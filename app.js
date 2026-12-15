const ELEMENTS = [
['H','Hydrogen',1,1,1],['He','Helium',2,18,1],['Li','Lithium',3,1,2],['Be','Beryllium',4,2,2],['B','Boron',5,13,2],['C','Carbon',6,14,2],['N','Nitrogen',7,15,2],['O','Oxygen',8,16,2],['F','Fluorine',9,17,2],['Ne','Neon',10,18,2],
['Na','Sodium',11,1,3],['Mg','Magnesium',12,2,3],['Al','Aluminum',13,13,3],['Si','Silicon',14,14,3],['P','Phosphorus',15,15,3],['S','Sulfur',16,16,3],['Cl','Chlorine',17,17,3],['Ar','Argon',18,18,3],
['K','Potassium',19,1,4],['Ca','Calcium',20,2,4],['Sc','Scandium',21,3,4],['Ti','Titanium',22,4,4],['V','Vanadium',23,5,4],['Cr','Chromium',24,6,4],['Mn','Manganese',25,7,4],['Fe','Iron',26,8,4],['Co','Cobalt',27,9,4],['Ni','Nickel',28,10,4],['Cu','Copper',29,11,4],['Zn','Zinc',30,12,4],['Ga','Gallium',31,13,4],['Ge','Germanium',32,14,4],['As','Arsenic',33,15,4],['Se','Selenium',34,16,4],['Br','Bromine',35,17,4],['Kr','Krypton',36,18,4],
['Rb','Rubidium',37,1,5],['Sr','Strontium',38,2,5],['Y','Yttrium',39,3,5],['Zr','Zirconium',40,4,5],['Nb','Niobium',41,5,5],['Mo','Molybdenum',42,6,5],['Tc','Technetium',43,7,5],['Ru','Ruthenium',44,8,5],['Rh','Rhodium',45,9,5],['Pd','Palladium',46,10,5],['Ag','Silver',47,11,5],['Cd','Cadmium',48,12,5],['In','Indium',49,13,5],['Sn','Tin',50,14,5],['Sb','Antimony',51,15,5],['Te','Tellurium',52,16,5],['I','Iodine',53,17,5],['Xe','Xenon',54,18,5],
['Cs','Cesium',55,1,6],['Ba','Barium',56,2,6],['Hf','Hafnium',72,4,6],['Ta','Tantalum',73,5,6],['W','Tungsten',74,6,6],['Re','Rhenium',75,7,6],['Os','Osmium',76,8,6],['Ir','Iridium',77,9,6],['Pt','Platinum',78,10,6],['Au','Gold',79,11,6],['Hg','Mercury',80,12,6],['Tl','Thallium',81,13,6],['Pb','Lead',82,14,6],['Bi','Bismuth',83,15,6],['Po','Polonium',84,16,6],['At','Astatine',85,17,6],['Rn','Radon',86,18,6],
['Fr','Francium',87,1,7],['Ra','Radium',88,2,7],['Rf','Rutherfordium',104,4,7],['Db','Dubnium',105,5,7],['Sg','Seaborgium',106,6,7],['Bh','Bohrium',107,7,7],['Hs','Hassium',108,8,7],['Mt','Meitnerium',109,9,7],['Ds','Darmstadtium',110,10,7],['Rg','Roentgenium',111,11,7],['Cn','Copernicium',112,12,7],['Nh','Nihonium',113,13,7],['Fl','Flerovium',114,14,7],['Mc','Moscovium',115,15,7],['Lv','Livermorium',116,16,7],['Ts','Tennessine',117,17,7],['Og','Oganesson',118,18,7]
];
const LANTHANIDES = [['La','Lanthanum',57],['Ce','Cerium',58],['Pr','Praseodymium',59],['Nd','Neodymium',60],['Pm','Promethium',61],['Sm','Samarium',62],['Eu','Europium',63],['Gd','Gadolinium',64],['Tb','Terbium',65],['Dy','Dysprosium',66],['Ho','Holmium',67],['Er','Erbium',68],['Tm','Thulium',69],['Yb','Ytterbium',70],['Lu','Lutetium',71]];
const ACTINIDES = [['Ac','Actinium',89],['Th','Thorium',90],['Pa','Protactinium',91],['U','Uranium',92],['Np','Neptunium',93],['Pu','Plutonium',94],['Am','Americium',95],['Cm','Curium',96],['Bk','Berkelium',97],['Cf','Californium',98],['Es','Einsteinium',99],['Fm','Fermium',100],['Md','Mendelevium',101],['No','Nobelium',102],['Lr','Lawrencium',103]];
const $ = id => document.getElementById(id);
let availability = new Map(), currentElement = null, currentMaterials = [], currentMaterial = null, searchTimer;
const API = '/api/aflow';

function showToast(message){const t=$('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)}
function makeCell(e,rowOverride,colOverride){const [symbol,name,z,col,row]=e;const cell=document.createElement('button');cell.className='element';cell.style.gridColumn=colOverride||col;cell.style.gridRow=rowOverride||row;cell.dataset.symbol=symbol;cell.dataset.name=name.toLowerCase();cell.innerHTML=`<span class="number">${z}</span><span class="symbol">${symbol}</span><span class="name">${name}</span><span class="tiny-count"></span>`;cell.disabled=true;cell.title=`${name} (${symbol}) — verifica disponibilità AFLOW`;cell.addEventListener('click',()=>selectElement(symbol));return cell}
function renderTable(){const root=$('periodicTable');root.innerHTML='';ELEMENTS.forEach(e=>root.appendChild(makeCell(e)));LANTHANIDES.forEach((e,i)=>root.appendChild(makeCell(e,9,i+4)));ACTINIDES.forEach((e,i)=>root.appendChild(makeCell(e,10,i+4)));}
function normalizeRows(data){if(Array.isArray(data))return data;if(data&&typeof data==='object'){const vals=Object.values(data);return vals.filter(x=>x&&typeof x==='object'&&!Array.isArray(x));}return []}
async function api(params){const url=new URL(API,location.origin);Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));const r=await fetch(url);const j=await r.json();if(!r.ok||j.error)throw new Error(j.error||`HTTP ${r.status}`);return j}
const SOLID_AT_ROOM_TEMPERATURE = new Set(['Li','Be','B','C','Na','Mg','Al','Si','P','S','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu','Hf','Ta','W','Re','Os','Ir','Pt','Au','Tl','Pb','Bi','Po','Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr','Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv']);
async function loadAvailability(){
 const available=[...SOLID_AT_ROOM_TEMPERATURE];
 document.querySelectorAll('.element').forEach(cell=>{
  const symbol=cell.dataset.symbol;
  if(SOLID_AT_ROOM_TEMPERATURE.has(symbol)){
   cell.classList.add('available');cell.disabled=false;
   cell.title=`${cell.dataset.name} (${symbol}) — solido a temperatura ambiente`;
   if(symbol==='Al')cell.querySelector('.tiny-count').textContent='1';
  }
 });
 $('elementCount').textContent=`${available.length} / 118 ELEMENTS`;
 $('tableStatus').textContent='ELEMENTI SOLIDI A TEMPERATURA AMBIENTE';
}
function filterTable(){const q=$('elementSearch').value.trim().toLowerCase();document.querySelectorAll('.element').forEach(c=>{const hit=!q||c.dataset.symbol.toLowerCase().includes(q)||c.dataset.name.includes(q);c.classList.toggle('filtered',!hit)});}
$('elementSearch').addEventListener('input',filterTable);
function switchView(view){$('homeView').classList.toggle('active',view==='home');$('materialView').classList.toggle('active',view==='material');window.scrollTo({top:0,behavior:'smooth'})}
async function selectElement(symbol,pure=false){if(symbol==='Al'&&!pure){document.querySelectorAll('.element').forEach(c=>c.classList.toggle('selected',c.dataset.symbol===symbol));$('compoundPicker').classList.remove('hidden');$('compoundPicker').scrollIntoView({behavior:'smooth',block:'nearest'});return;}$('compoundPicker').classList.add('hidden');const e=ELEMENTS.concat(LANTHANIDES,ACTINIDES).find(x=>x[0]===symbol);if(!e)return;currentElement=e;document.querySelectorAll('.element').forEach(c=>c.classList.toggle('selected',c.dataset.symbol===symbol));$('materialSymbol').textContent=e[0];$('materialName').textContent=e[1];$('materialAtomicNumber').textContent=e[2];$('materialStamp').textContent=e[0];$('structureList').innerHTML='<div class="empty-state"><span class="loader"></span> Ricerca strutture in AFLOW LIB1…</div>';$('structureCount').textContent='…';$('detailPlaceholder').classList.remove('hidden');$('detailContent').classList.add('hidden');switchView('material');try{const result=await api({action:'materials',element:symbol});currentMaterials=result.rows||[];$('structureCount').textContent=currentMaterials.length;$('structureList').innerHTML='';if(!currentMaterials.length){$('structureList').innerHTML='<div class="empty-state">Nessuna struttura unary trovata in LIB1 per questo elemento.</div>';return;}currentMaterials.forEach((m,i)=>{const b=document.createElement('button');b.className='structure-item';const formula=m.compound||symbol;const proto=m.aflow_prototype_label_relax||m.prototype||m.Pearson_symbol_relax||m.Bravais_lattice_relax||'Structure';b.innerHTML=`<strong>${escapeHtml(formula)}</strong><small>${escapeHtml(proto)} · ${m.spacegroup_relax?`SG ${m.spacegroup_relax}`:'space group n/d'}</small>`;b.addEventListener('click',()=>loadMaterial(m,b));$('structureList').appendChild(b)});if(currentMaterials.length===1)$('structureList').firstChild.click();}catch(err){$('structureList').innerHTML=`<div class="empty-state">Errore durante la richiesta AFLOW.<br>${escapeHtml(err.message)}</div>`;$('structureCount').textContent='0';}}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function setMetric(id,value){$(id).textContent=(value===undefined||value===null||value===''||value==='null')?'—':value}
async function loadMaterial(m,button){currentMaterial=m;document.querySelectorAll('.structure-item').forEach(x=>x.classList.toggle('active',x===button));$('detailPlaceholder').classList.add('hidden');$('detailContent').classList.remove('hidden');$('selectedFormula').textContent=m.compound||currentElement[0];$('selectedPrototype').textContent=m.aflow_prototype_label_relax||m.prototype||m.Pearson_symbol_relax||'AFLOW LIB1 structure';setMetric('metricGap',m.Egap!==undefined?`${m.Egap} eV`:'—');setMetric('metricGapType',m.Egap_type);setMetric('metricSpaceGroup',m.spacegroup_relax);setMetric('metricAtoms',m.natoms);$('aflowRecordLink').href=m.auid?`https://aflow.org/material/?id=${encodeURIComponent(m.auid)}`:'#';$('rawRecord').textContent=JSON.stringify(m,null,2);renderCrystalProperties(m);renderBandPlaceholder();$('bandsFileNote').textContent='';try{const detail=await api({action:'detail',aurl:m.aurl});if(detail.record){$('rawRecord').textContent=JSON.stringify(detail.record,null,2);renderCrystalProperties({...m,...detail.record});}if(detail.bandData){const ok=plotBands(detail.bandData);if(!ok)renderBandPlaceholder('Il file data.bands.json è presente ma il suo schema non è ancora riconosciuto dal visualizzatore.');}else{$('bandsFileNote').textContent=detail.bandError||'AFLOW non espone un file data.bands.json per questo record.';}}catch(e){$('bandsFileNote').textContent='Dettagli aggiuntivi non caricati: '+e.message;}}
function renderCrystalProperties(m){const props=[['CHEMICAL FORMULA',m.compound],['CRYSTAL SYSTEM',m.crystal_system||m.lattice_system_relax],['BRAVAIS LATTICE',m.Bravais_lattice_relax],['PEARSON SYMBOL',m.Pearson_symbol_relax],['SPACE GROUP',m.spacegroup_relax],['NUMBER OF ATOMS',m.natoms],['CELL VOLUME (Å³)',m.volume_cell],['DENSITY',m.density],['BAND GAP TYPE',m.Egap_type],['DFT CODE',m.dft_type],['BAND K-PATH',m.kpoints_bands_path],['AFLOW UID',m.auid]];$('crystalProperties').innerHTML=props.map(([k,v])=>`<div class="property"><span>${k}</span><b>${escapeHtml(v??'—')}</b></div>`).join('')}
function renderBandPlaceholder(message){$('bandsChart').innerHTML=`<div class="chart-empty"><span>↗</span><b>Band structure non disponibile in anteprima</b><small>${escapeHtml(message||'Il visualizzatore mostrerà esclusivamente dati di banda effettivamente recuperati da AFLOW. Nessuna curva viene simulata o inventata.')}</small></div>`}
function plotBands(data){let points=data;if(data&&data.bands)points=data.bands;if(data&&data.band_structure)points=data.band_structure;if(!Array.isArray(points)||!points.length)return false;let traces=[];if(Array.isArray(points[0])&&Array.isArray(points[0][0])){points.forEach((band,i)=>{const x=band.map(p=>p[0]),y=band.map(p=>p[1]);traces.push({x,y,mode:'lines',type:'scatter',line:{width:1.5,color:'#6d963c'},name:`Band ${i+1}`,showlegend:false})})}else if(Array.isArray(points[0])&&points[0].length>=2){traces=[{x:points.map(p=>p[0]),y:points.map(p=>p[1]),mode:'markers+lines',type:'scatter',line:{color:'#719a43'},marker:{size:3},showlegend:false}]}else return false;Plotly.newPlot('bandsChart',traces,{margin:{l:55,r:20,t:20,b:45},paper_bgcolor:'#0e151d',plot_bgcolor:'#0e151d',font:{family:'DM Mono, monospace',size:10,color:'#a2afbb'},xaxis:{title:'k-path',gridcolor:'#293744',zeroline:false},yaxis:{title:'Energy (eV)',gridcolor:'#293744',zeroline:true,zerolinecolor:'#718b55'},showlegend:false},{responsive:true,displaylogo:false});return true}
const backButton=$('backButton');if(backButton)backButton.addEventListener('click',()=>switchView('home'));
$('closeCompoundPicker').addEventListener('click',()=>{ $('compoundPicker').classList.add('hidden');document.querySelectorAll('.element').forEach(c=>c.classList.remove('selected'));});
$('pureAlOption').addEventListener('click',async()=>{ $('compoundPicker').classList.add('hidden');$('homeView').classList.remove('active');$('materialView').classList.add('active');$('aluminumVisuals').classList.remove('hidden');drawAluminumViews();try{const data=await api({action:'materials',element:'Al'});const m=(data.rows||[]).find(x=>x.auid==='aflow:0c478d32dc110702')||(data.rows||[])[0];if(m){$('alParameters').innerHTML=[['STRUTTURA CRISTALLINA',m.Bravais_lattice_relax+' · '+m.crystal_system],['GRUPPO SPAZIALE',`Fm-3m (${m.spacegroup_relax})`],['DENSITÀ',Number(m.density).toFixed(2)+' g/cm³']].map(([k,v])=>`<div class="property"><span>${k}</span><b>${v??'—'}</b></div>`).join('');$('dftRecordSummary').innerHTML=`Record di riferimento: <strong>AFLOW LIB1 · Al</strong>. Metodo DFT: <strong>${(m.dft_type||[]).join(', ')||'non specificato'}</strong>. Percorso k: <strong>${m.kpoints_bands_path||'non disponibile nel record AFLOW'}</strong>.`;loadAluminumBandData();}}catch(e){$('dftBandChart').textContent='Errore nel caricamento del record AFLOW: '+e.message;}});
$('compoundSearch').addEventListener('input',()=>{const q=$('compoundSearch').value.toLowerCase();document.querySelectorAll('#compoundPicker .compound-option').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q));});
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b===btn));['bands','structure','record'].forEach(t=>$(`${t}Tab`).classList.toggle('hidden',btn.dataset.tab!==t));}));
async function loadAluminumBandData(){
 const chart=$('dftBandChart');
 chart.innerHTML='<div class="empty-state">Caricamento delle bande DFT AFLOW…</div>';
 try{
  const result=await api({action:'detail',aurl:'aflowlib.duke.edu:AFLOWDATA/ICSD_WEB/FCC/Al1_ICSD_606004'});
  const record=result.record||{};
  $('dftRecordSummary').innerHTML=`Record AFLOW: <strong>${record.auid||'Al FCC'}</strong>. Metodo DFT: <strong>${(record.dft_type||[]).join(', ')||'non specificato'}</strong>. Percorso k: <strong>${(record.kpoints_bands_path||[]).join(' · ')||'non disponibile'}</strong>.`;
  if(result.bandData&&plotBands(result.bandData)){chart.dataset.loaded='true';}
  else if(result.bandPlotUrl){chart.innerHTML=`<figure class="aflow-band-figure"><img src="${escapeHtml(result.bandPlotUrl)}" alt="Bande DFT e densità degli stati dell'alluminio da AFLOW"><figcaption>Grafico DFT pubblicato nel record AFLOW LIB1 (bande e densità degli stati).</figcaption></figure>`;}
  else chart.innerHTML=`<div class="empty-state">${result.bandError||'Grafico DFT non disponibile nel record AFLOW.'}</div>`;
 }catch(error){chart.innerHTML='<div class="empty-state">Non è stato possibile recuperare le bande AFLOW: '+escapeHtml(error.message)+'</div>';}
}
function drawAluminumViews(){
 const a=4.049, h=a/2;
 const corners=[];
 for(const x of [-h,h])for(const y of [-h,h])for(const z of [-h,h])corners.push([x,y,z]);
 const atoms=corners.concat([[h,0,0],[-h,0,0],[0,h,0],[0,-h,0],[0,0,h],[0,0,-h]]);
 const edges=[];
 for(let i=0;i<corners.length;i++)for(let j=i+1;j<corners.length;j++){
  const diff=corners[i].filter((v,k)=>v!==corners[j][k]).length;
  if(diff===1)edges.push([i,j]);
 }
 const lx=[],ly=[],lz=[];
 edges.forEach(([i,j])=>{lx.push(corners[i][0],corners[j][0],null);ly.push(corners[i][1],corners[j][1],null);lz.push(corners[i][2],corners[j][2],null)});
 Plotly.newPlot('alCell3d',[
  {type:'scatter3d',mode:'lines',x:lx,y:ly,z:lz,line:{color:'#b7ef55',width:5},hoverinfo:'skip',name:'Cella convenzionale'},
  {type:'scatter3d',mode:'markers',x:atoms.map(p=>p[0]),y:atoms.map(p=>p[1]),z:atoms.map(p=>p[2]),marker:{size:8,color:'#79b9ff'},name:'Al'}
 ],{margin:{l:0,r:0,t:0,b:0},paper_bgcolor:'#111821',scene:{aspectmode:'cube',xaxis:{title:'x (Å)'},yaxis:{title:'y (Å)'},zaxis:{title:'z (Å)'}}},{responsive:true,displaylogo:false});
 const verts=[];
 for(let zero=0;zero<3;zero++)for(const p of [-1,1])for(const q of [-2,2]){
  for(const swap of [false,true]){const v=[0,0,0],ix=[0,1,2].filter(i=>i!==zero);v[ix[0]]=swap?q:p;v[ix[1]]=swap?p:q;verts.push(v)}
 }
 const uniq=[...new Map(verts.map(v=>[v.join(','),v])).values()];
 Plotly.newPlot('alBz3d',[
  {type:'mesh3d',x:uniq.map(v=>v[0]),y:uniq.map(v=>v[1]),z:uniq.map(v=>v[2]),alphahull:0,opacity:.62,color:'#7cae56',flatshading:true,name:'1BZ'},
  {type:'scatter3d',mode:'markers+text',x:[0],y:[0],z:[0],text:['Γ'],textposition:'top center',marker:{size:4,color:'#fff'},name:'Γ'}
 ],{margin:{l:0,r:0,t:0,b:0},paper_bgcolor:'#111821',scene:{aspectmode:'cube',xaxis:{title:'kx (2π/a)'},yaxis:{title:'ky (2π/a)'},zaxis:{title:'kz (2π/a)'}}},{responsive:true,displaylogo:false});
}
renderTable();loadAvailability();
