const BASE = 'https://aflow.org/API/aflux/';
const SEARCH_FIELDS = 'compound,auid,aurl,species,composition,stoichiometry,nspecies,natoms,spacegroup_relax,Pearson_symbol_relax,Bravais_lattice_relax,crystal_system,lattice_system_relax,geometry,volume_cell,density,Egap,Egap_type,enthalpy_formation_atom,energy_atom,prototype,aflow_prototype_label_relax,dft_type,kpoints_bands_path,files';

function rowsFrom(payload) {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    if (Array.isArray(payload.data)) return payload.data;
    return Object.values(payload).filter(v => v && typeof v === 'object' && !Array.isArray(v) && (v.auid || v.compound || v.species));
  }
  return [];
}
function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');
  res.end(JSON.stringify(body));
}
async function aflux(query) {
  const url = BASE + '?' + query;
  const response = await fetch(url, {headers:{'Accept':'application/json'}});
  if (!response.ok) throw new Error(`AFLOW AFLUX HTTP ${response.status}`);
  return response.json();
}
function encodeMatchbook(parts) { return parts.join(','); }
module.exports = async (req, res) => {
  try {
    const {action, element, aurl} = req.query || {};
    if (action === 'elements') {
      // LIB1 is AFLOW's unary prototype catalog. Pull a bounded set of unary records
      // and derive the enabled periodic-table symbols from the returned species.
      const payload = await aflux(encodeMatchbook([`nspecies(1)`, SEARCH_FIELDS, `$catalog(lib1)`, `$paging(0)`]));
      const rows = rowsFrom(payload);
      return json(res, 200, {rows, source:'AFLOW LIB1', catalog:'lib1', note:'Element availability is derived from unary LIB1 records returned by AFLUX.'});
    }
    if (action === 'materials') {
      if (!/^[A-Z][a-z]?$/.test(element || '')) return json(res, 400, {error:'Invalid element symbol.'});
      const payload = await aflux(encodeMatchbook([`species(${element})`,`nspecies(1)`,SEARCH_FIELDS,`$catalog(lib1)`,`$paging(1,100)`]));
      return json(res, 200, {rows:rowsFrom(payload),source:'AFLOW LIB1',element});
    }
    if (action === 'detail') {
      if (!aurl || typeof aurl !== 'string' || aurl.length > 2000) return json(res, 400, {error:'Missing or invalid AFLOW URL.'});
      // aurl is a database-provided locator; restrict it to AFLOW hosts and paths.
      let root;
      if (aurl.startsWith('http://') || aurl.startsWith('https://')) {
        const u = new URL(aurl);
        if (!['aflowlib.duke.edu','aflow.org'].includes(u.hostname)) return json(res, 400, {error:'Untrusted AFLOW locator.'});
        root = u.origin + u.pathname.replace(/\/$/,'');
      } else {
        const clean = aurl.replace(/^aflowlib\.duke\.edu:/,'');
        if (!clean.startsWith('AFLOWDATA/') || clean.includes('..')) return json(res, 400, {error:'Invalid AFLOW locator.'});
        root = 'https://aflowlib.duke.edu/' + clean.replace(/^\//,'').replace(/\/$/,'');
      }
      const recordResponse = await fetch(root + '/aflowlib.json');
      if (!recordResponse.ok) return json(res, 200, {record:null,bandData:null,bandError:'aflowlib.json non disponibile per questo record.'});
      const record = await recordResponse.json();
      let bandData = null, bandError = null, bandsUrl = null;
      for (const filename of ['data.bands.json','edata.bands.json']) {
        const bandResponse = await fetch(root + '/' + filename);
        if (!bandResponse.ok) continue;
        try { bandData = await bandResponse.json(); bandsUrl = root + '/' + filename; break; }
        catch (_) { bandError = filename + ' non è in formato JSON leggibile.'; }
      }
      if (!bandData && !bandError) bandError = 'Né data.bands.json né edata.bands.json sono disponibili per questo record.';
      const bandPlotUrl = root + '/' + String(record.prototype || '').replace(/[^a-zA-Z0-9._-]/g,'') + '_banddos.png';
      let bandPlotDataUrl = null;
      try {
        const imageResponse = await fetch(bandPlotUrl);
        if (imageResponse.ok && (imageResponse.headers.get('content-type') || '').includes('image/png')) {
          bandPlotDataUrl = 'data:image/png;base64,' + Buffer.from(await imageResponse.arrayBuffer()).toString('base64');
        }
      } catch (_) {}
      return json(res, 200, {record,bandData,bandError,recordUrl:root+'/aflowlib.json',bandsUrl,bandPlotUrl,bandPlotDataUrl});
    }
    if (action === 'rawbands') {
      if (!aurl || typeof aurl !== 'string' || aurl.length > 2000) return json(res, 400, {error:'Missing AFLOW URL.'});
      const clean = aurl.replace(/^aflowlib\.duke\.edu:/,'');
      if (!clean.startsWith('AFLOWDATA/') || clean.includes('..')) return json(res, 400, {error:'Invalid AFLOW locator.'});
      const root = 'https://aflowlib.duke.edu/' + clean.replace(/^\//,'').replace(/\/$/,'');
      try {
        const metadataResponse = await fetch(root + '/aflowlib.json');
        if (!metadataResponse.ok) return json(res, 404, {ok:false,status:metadataResponse.status,length:0,base64:'',error:'AFLOW metadata not available.'});
        const metadata = await metadataResponse.json();
        const file = (metadata.files || []).find(name => /^[a-zA-Z0-9._-]+_bandsdata\.json\.xz$/.test(name));
        if (!file) return json(res, 404, {ok:false,status:404,length:0,base64:'',error:'AFLOW bandsdata file not listed.'});
        const response = await fetch(root + '/' + file);
        const bytes = response.ok ? Buffer.from(await response.arrayBuffer()) : null;
        return json(res, response.ok ? 200 : 404, {ok:response.ok,status:response.status,file,length:bytes?.length||0,base64:bytes?.toString('base64')||''});
      } catch (error) {
        return json(res, 502, {error:error.message || 'AFLOW band data fetch failed.'});
      }
    }
    return json(res, 400, {error:'Unknown action. Use elements, materials, or detail.'});
  } catch (error) {
    return json(res, 502, {error:error.message || 'AFLOW request failed.'});
  }
};
