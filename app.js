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
let availability = new Map(), currentElement = null, currentMaterials = [], currentMaterial = null, searchTimer, materialPageVersion = 0;
let aluminumLatticeConstant = 4.039048, currentAlKPath = null, currentAlKPointsPerSegment = 20, currentBandMaterial = "Al";
const MATERIAL_MODEL_DEFAULTS = {
 Si:{modelV111:"-0.2241",modelV200:"0.0551",tbEs:"-5.2",tbEp:"1.715",tbVss:"-1.8",tbVsp:"2.7",tbVpps:"3.0",tbVppp:"-0.75",siElMass:"1",siPPV3:"-0.2241",siPPV8:"0.0551",siPPV11:"0.0724",pseudoCoreRadius:"1.16"},
 C:{modelV111:"-0.210",modelV200:"0.040",tbEs:"-17.52",tbEp:"-8.97",tbVss:"-6.77",tbVsp:"5.58",tbVpps:"5.04",tbVppp:"-1.52",pseudoCoreRadius:"1.16"},
 NaCl:{modelV111:"-0.18",modelV200:"0.04",tbEs:"-12",tbEp:"-4",tbVss:"-0.25",tbVsp:"0.3",tbVpps:"0.3",tbVppp:"-0.05",pseudoCoreRadius:"1.16",naclIonicOffset:"14"}
};
const MATERIAL_MODEL_CONTROL_IDS=["modelEffectiveMass","modelV111","modelV200","tbEs","tbEp","tbVss","tbVsp","tbVpps","tbVppp","pseudoCoreRadius","siElMass","siPPV3","siPPV8","siPPV11","naclIonicOffset"];
const materialModelSettings=Object.create(null);
function saveMaterialModelSettings(material=currentBandMaterial){
 const values={...(materialModelSettings[material]||{})};
 MATERIAL_MODEL_CONTROL_IDS.forEach(id=>{const control=$(id);if(control)values[id]=control.value;});
 materialModelSettings[material]=values;
}
function applyMaterialModelSettings(material,defaults={}){
 const values={...defaults,...(materialModelSettings[material]||{})};
 Object.entries(values).forEach(([id,value])=>{const control=$(id);if(control)control.value=value;});
}
const DEFAULT_FCC_KPATH = ["\\Gamma-X","X-W","W-K","K-\\Gamma","\\Gamma-L","L-U","U-W","W-L","L-K","U-X"];
const API = '/api/aflow';

function restoreAlModelPresentation(){
 const cards=document.querySelectorAll(".band-model-card");
 cards[0].querySelector(".model-controls")?.remove();
 cards[0].querySelector("h3").textContent="Reticolo vuoto";
 cards[0].querySelector(".model-caption").textContent="Bande di elettrone libero ripiegate nella prima zona di Brillouin dell’alluminio FCC; gli incroci restano degeneri.";
 cards[1].querySelector("h3").textContent="Elettrone quasi libero";
 cards[1].querySelector(".model-intro").textContent="Il modello NFE usa un potenziale periodico locale, limitato ai gusci FCC (111) e (200), con una base di 27 onde piane. I valori iniziali dei coefficienti per l’alluminio seguono il fitting di Ashcroft (Ashcroft, Philosophical Magazine 8 (1963)). Nell’approssimazione NFE si mantengono V111 e V200 e si pongono a zero gli altri coefficienti. I valori iniziali sono scelti per adattarsi al meglio alle bande DFT; puoi modificarli qui sotto.";
 cards[1].querySelectorAll(".model-intro")[1]?.remove();
 cards[1].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRI DEI MODELLI</div><p>Il reticolo e il percorso k vengono letti dallo stesso record AFLOW usato per il confronto DFT.</p></div><button id="updateBandModels" type="button">Aggiorna grafici</button></div><div class="model-inputs"><label for="modelEffectiveMass">Massa efficace m<sup>*</sup>/m<sub>e</sub><input id="modelEffectiveMass" type="number" min="0.5" max="2" step="0.05" value="1.00"></label><label for="modelV111">Fattore V<sub>111</sub> (eV)<input id="modelV111" type="number" min="-2" max="2" step="0.01" value="0.2435"></label><label for="modelV200">Fattore V<sub>200</sub> (eV)<input id="modelV200" type="number" min="-2" max="2" step="0.01" value="0.7646"></label></div><p id="modelEnergyReference" class="model-energy-reference">Calcolo delle bande in corso…</p>';
 const nfeCaption=cards[1].querySelector(".model-caption");if(nfeCaption)nfeCaption.textContent="La matrice delle onde piane apre gap ai piani di Bragg. Per Al si usano i fattori empirici V111 e V200, modificabili in questo riquadro.";
 cards[2].querySelector("h3").textContent="Tight Binding FCC";
 cards[2].querySelector(".model-intro").textContent="Per i calcoli computazionali è stato utilizzato il modello sp³ Slater–Koster ortogonale FCC a primi vicini. Gli onsite e gli integrali di hopping sono regolabili.";
 cards[2].querySelectorAll("p")[1].innerHTML="Hamiltoniana Slater–Koster sp³ FCC: onsite εₛ, εₚ e integrali Vₛₛσ, Vₛₚσ, Vₚₚσ, Vₚₚπ";
 cards[2].querySelector(".model-caption").textContent="Per i calcoli computazionali è stato utilizzato il modello sp³ Slater–Koster ortogonale FCC a primi vicini. Gli onsite e gli integrali di hopping sono regolabili.";
 cards[2].querySelector(".model-controls").innerHTML='<div class="model-inputs tb-inputs"><label for="tbEs">Energia onsite εₛ (eV)<input id="tbEs" type="number" step="0.1" value="-6.0"></label><label for="tbEp">Energia onsite εₚ (eV)<input id="tbEp" type="number" step="0.1" value="-2.0"></label><label for="tbVss">Vₛₛσ (eV)<input id="tbVss" type="number" step="0.05" value="-0.50"></label><label for="tbVsp">Vₛₚσ (eV)<input id="tbVsp" type="number" step="0.05" value="0.80"></label><label for="tbVpps">Vₚₚσ (eV)<input id="tbVpps" type="number" step="0.05" value="1.50"></label><label for="tbVppp">Vₚₚπ (eV)<input id="tbVppp" type="number" step="0.05" value="-0.40"></label></div>';
 cards[3].querySelector("h3").textContent="Pseudopotenziale";
 cards[3].querySelector(".model-intro").textContent="Pseudopotenziale locale Ashcroft: il parametro regolabile rc determina il raggio del core vuoto; i suoi coefficienti di Fourier costruiscono gli accoppiamenti tra onde piane. Il calcolo usa 27 onde piane e riferisce le bande al livello di Fermi stimato per tre elettroni di valenza per cella.";
 clearBePseudoCaption();
 cards[3].querySelector(".model-controls").innerHTML='<label for="pseudoCoreRadius">Raggio del core r<sub>c</sub> (a₀)<input id="pseudoCoreRadius" type="number" min="0.5" max="2" step="0.01" value="1.16"></label>';
 $("updateBandModels").addEventListener("click",updateTheoreticalBands);
 ["modelEffectiveMass","modelV111","modelV200","tbEs","tbEp","tbVss","tbVsp","tbVpps","tbVppp","pseudoCoreRadius"].forEach(id=>$(id).addEventListener("input",updateTheoreticalBands));
}
function showToast(message){const t=$('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)}
function makeCell(e,rowOverride,colOverride){const [symbol,name,z,col,row]=e;const cell=document.createElement('button');cell.className='element';cell.style.gridColumn=colOverride||col;cell.style.gridRow=rowOverride||row;cell.dataset.symbol=symbol;cell.dataset.name=name.toLowerCase();cell.innerHTML=`<span class="number">${z}</span><span class="symbol">${symbol}</span><span class="name">${name}</span><span class="tiny-count"></span>`;cell.disabled=true;cell.title=`${name} (${symbol}) — verifica disponibilità AFLOW`;cell.addEventListener('click',()=>selectElement(symbol));return cell}
function renderTable(){const root=$('periodicTable');root.innerHTML='';ELEMENTS.forEach(e=>root.appendChild(makeCell(e)));LANTHANIDES.forEach((e,i)=>root.appendChild(makeCell(e,9,i+4)));ACTINIDES.forEach((e,i)=>root.appendChild(makeCell(e,10,i+4)));}
function normalizeRows(data){if(Array.isArray(data))return data;if(data&&typeof data==='object'){const vals=Object.values(data);return vals.filter(x=>x&&typeof x==='object'&&!Array.isArray(x));}return []}
async function api(params){const url=new URL(API,location.origin);Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));const r=await fetch(url);const j=await r.json();if(!r.ok||j.error)throw new Error(j.error||`HTTP ${r.status}`);return j}
const SOLID_AT_ROOM_TEMPERATURE = new Set(['Li','Be','B','C','Na','Mg','Al','Si','P','S','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu','Hf','Ta','W','Re','Os','Ir','Pt','Au','Tl','Pb','Bi','Po','Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr','Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv']);
const MATERIAL_PAGES = new Set(["Al","Si","Li","Na","Be","C","Cl"]);
async function loadAvailability(){
 document.querySelectorAll('.element').forEach(cell=>{
  const symbol=cell.dataset.symbol,available=MATERIAL_PAGES.has(symbol);
  cell.classList.toggle('available',available);cell.disabled=!available;
  if(available){cell.title=`${cell.dataset.name} (${symbol}) — pagina materiale disponibile`;cell.querySelector('.tiny-count').textContent='1';}
  else cell.title=`${cell.dataset.name} (${symbol}) — pagina non ancora disponibile`;
 });
 $('elementCount').textContent=`${MATERIAL_PAGES.size} / 118 ELEMENTS`;
 $('tableStatus').textContent='PAGINE MATERIALI DISPONIBILI';
}
function filterTable(){const q=$('elementSearch').value.trim().toLowerCase();document.querySelectorAll('.element').forEach(c=>{const hit=!q||c.dataset.symbol.toLowerCase().includes(q)||c.dataset.name.includes(q);c.classList.toggle('filtered',!hit)});}
$('elementSearch').addEventListener('input',filterTable);
function switchView(view){$('homeView').classList.toggle('active',view==='home');$('materialView').classList.toggle('active',view==='material');window.scrollTo({top:0,behavior:'smooth'})}

function siPlaneWaveHamiltonian(k,a,factors,maxNorm2=8){
 const basis=buildFccReciprocalBasis(maxNorm2),kin=3.80998212,form={3:factors.v3*13.605693,8:factors.v8*13.605693,11:factors.v11*13.605693};
 return basis.map((g,i)=>basis.map((other,j)=>{
  const q=k.map((v,n)=>v+g[n]*2*Math.PI/a);
  if(i===j)return kin*q.reduce((s,v)=>s+v*v,0);
  const d=g.map((v,n)=>v-other[n]),shell=d.reduce((s,v)=>s+v*v,0),value=form[shell]||0;
  if(currentBandMaterial==="NaCl"){
   const allowed=d.every(v=>Math.abs(v)%2===0)||d.every(v=>Math.abs(v)%2===1);
   if(!allowed)return 0;
   const unlikeIons=d.some(v=>Math.abs(v)%2===1);
   return value*(unlikeIons?2:0.15);
  }
  return value;
 }));
}
function siTightBindingHamiltonian(k,a,p,ionicOffset=0){
 const h=Array.from({length:8},()=>Array(8).fill(0));
 const ionicShift=Math.max(0,Number(ionicOffset)||0);for(const sub of [0,1]){const shift=currentBandMaterial==="NaCl"?(sub===0?-ionicShift/2:ionicShift/2):0;h[sub*4][sub*4]=p.es+shift;for(let i=1;i<4;i++)h[sub*4+i][sub*4+i]=p.ep+shift;}
 const bonds=currentBandMaterial==="NaCl"?[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2],[0,0,-2]]:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
 for(const b of bonds){
  const n=b.map(v=>v/Math.sqrt(3)),d=b.map(v=>v*a/4),phase=k.reduce((s,v,i)=>s+v*d[i],0),c=Math.cos(phase);
  h[0][4]+=p.vss*c;h[4][0]=h[0][4];
  for(let i=0;i<3;i++){
   const sp=n[i]*p.vsp*c;h[0][5+i]+=sp;h[5+i][0]=sp;
   h[i+1][4]-=sp;h[4][i+1]=-sp;
   for(let j=0;j<3;j++){
    const pp=(n[i]*n[j]*p.vpps+((i===j?1:0)-n[i]*n[j])*p.vppp)*c;
    h[i+1][5+j]+=pp;h[5+j][i+1]=h[i+1][5+j];
   }
  }
 }
 return h;
}
function renderSiliconModels(rawPath,a,nkpts,planeWaveCutoff=8){
 const route=buildFccBandPath(rawPath,a,nkpts),segments=[
  {id:"emptyLatticeChart",color:"#76d8d1",bands:[]},
  {id:"nearlyFreeChart",color:"#b7ef55",bands:[]},
  {id:"tightBindingChart",color:"#f0a36d",bands:[]},
  {id:"pseudoPotentialChart",color:"#c49bff",bands:[]}
 ];
 const basis=buildFccReciprocalBasis(4),nb=8;

 const siTB={es:Number($("tbEs").value),ep:Number($("tbEp").value),vss:Number($("tbVss").value),vsp:Number($("tbVsp").value),vpps:Number($("tbVpps").value),vppp:Number($("tbVppp").value)};
 const mass=Math.max(.1,Number($("siElMass")?.value)||1);
 const facN={v3:Number($("modelV111")?.value)||0,v8:Number($("modelV200")?.value)||0,v11:0};
 const facP=currentBandMaterial==="NaCl"?{v3:getModelParameter("modelV111",-0.18,-2,2),v8:getModelParameter("modelV200",0.04,-2,2),v11:0}:{v3:Number($("siPPV3")?.value)||0,v8:Number($("siPPV8")?.value)||0,v11:Number($("siPPV11")?.value)||0};
 const arrays=[Array.from({length:basis.length},()=>[]),Array.from({length:nb},()=>[]),Array.from({length:8},()=>[]),Array.from({length:nb},()=>[])];
 let valence=Array.from({length:4},()=>[]),conduction=Array.from({length:4},()=>[]);
 for(const pt of route.points){
  if(!pt.k){arrays.forEach(set=>set.forEach(b=>b.push([null,null])));continue}
  const k=pt.k,q=basis.map(g=>k.map((v,i)=>v+g[i]*2*Math.PI/a));
  const el=q.map(v=>[pt.x,3.80998212/mass*v.reduce((s,x)=>s+x*x,0)]);
  const nfe=symmetricEigenvalues(siPlaneWaveHamiltonian(k,a,facN,planeWaveCutoff)).slice(0,nb).map(e=>[pt.x,e]);
  const pp=symmetricEigenvalues(siPlaneWaveHamiltonian(k,a,facP,planeWaveCutoff)).slice(0,nb).map(e=>[pt.x,e]);
  const tb=symmetricEigenvalues(siTightBindingHamiltonian(k,a,siTB,getModelParameter("naclIonicOffset",8,0,14))).slice(0,8).map(e=>[pt.x,e]);
  [el,nfe,tb,pp].forEach((set,m)=>set.forEach((v,i)=>arrays[m][i].push(v)));
  [el,nfe,tb,pp].forEach((set,m)=>{valence[m].push(set[3][1]);conduction[m].push(set[4][1]);});
 }
 const mu=valence.map((v,m)=>(Math.max(...v)+Math.min(...conduction[m]))/2);
 arrays.forEach((set,m)=>{const curves=set.map(b=>({x:b.map(p=>p[0]),y:b.map(p=>p[1]===null?null:p[1]-mu[m])}));renderModelChart(segments[m].id,curves,route,segments[m].color);});
 const energyReference=$("modelEnergyReference");if(energyReference)energyReference.textContent="Energie riferite al centro tra massimo di valenza e minimo di conduzione del modello.";
}
async function openSiliconPage(){
 const pageVersion=++materialPageVersion;
 const m=await fetch("/data/materials/si.json").then(r=>r.json());
 if(pageVersion!==materialPageVersion)return;
 const s=m.structure,a=s.latticeConstantAngstrom;
 currentBandMaterial="Si";aluminumLatticeConstant=a;currentAlKPath=m.bandPath;currentAlKPointsPerSegment=m.pointsPerSegment;
 $("materialSymbol").textContent=m.symbol;$("materialName").textContent=m.name;$("materialAtomicNumber").textContent=m.atomicNumber;$("materialStamp").textContent=m.symbol;
 $("materialValence").textContent=m.valenceElectrons+" elettroni di valenza · "+m.electronConfiguration;$("materialValence").classList.remove("hidden");
 switchView("material");$("aluminumVisuals").classList.remove("hidden");
 clearLatticeCaption();clearBePseudoCaption();
 document.querySelector("#aluminumVisuals article:first-child h2").textContent="Silicio · diamante (FCC + base di due atomi)";
 document.querySelector("#aluminumVisuals .lattice-parameter").insertAdjacentHTML("beforeend",'<small class="model-intro">Cella convenzionale FCC con base doppia: 8 atomi di Si.</small>');
 document.querySelector("#emptyLatticeChart").parentElement.querySelector(".model-caption").textContent="EL: elettroni liberi ripiegati nella zona di Brillouin del reticolo FCC. La base diatomica e il potenziale periodico sono trascurati.";
 const cards=document.querySelectorAll(".band-model-card");
 cards[1].querySelector(".model-intro").textContent="NFE: onde piane accoppiate dal potenziale periodico del diamante. I primi form factor empirici del silicio sono V3 = −0,2241 Ry e V8 = 0,0551 Ry.";
 cards[1].querySelector(".model-intro").insertAdjacentHTML("afterend",'<p class="model-intro">Il modello usa i form factor V3 e V8; gli altri sono posti a zero. È un’approssimazione didattica, non un fit ai dati DFT.</p>');
 cards[2].querySelector("h3").textContent="Tight Binding · diamante";
  cards[2].querySelector(".model-intro").textContent="Modello sp³ Slater–Koster a primi vicini: quattro bande di valenza (turchesi) e quattro di conduzione (ambra), con due sottoreticoli A/B. Le curve più marcate evidenziano i bordi delle bande.";
 cards[2].querySelector(".model-caption").textContent="Set sp³ ortogonale di riferimento per il Si, basato sui parametri empirici di Vogl et al.: εₛ = −5,20 eV, εₚ = 1,715 eV, Vₛₛσ = −1,80 eV, Vₛₚσ = 2,70 eV, Vₚₚσ = 3,00 e Vₚₚπ = −0,75 eV. Le bande sono riferite al livello di Fermi; i parametri restano regolabili.";
 cards[3].querySelector("h3").textContent="Pseudopotenziale empirico · Si";
 cards[3].querySelector(".model-intro").textContent="Potenziale periodico locale in base di onde piane: i tre form factor V3, V8 e V11 sono regolabili e i valori iniziali sono quelli empirici del silicio.";
 const priorMass=$("siElMass")?.value||"1";cards[0].querySelector(".model-controls")?.remove();
 const elControls=document.createElement("div");elControls.className="model-controls si-model-controls";elControls.innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRO DEL MODELLO EL</div><p>Massa efficace relativa alla massa dell’elettrone.</p></div></div><div class="model-inputs"><label for="siElMass">Massa efficace m*/mₑ<input id="siElMass" type="number" min="0.1" max="5" step="0.05" value="'+priorMass+'"></label></div>';
 cards[0].querySelector("#emptyLatticeChart").before(elControls);
 cards[1].querySelector(".model-controls").style.display="";
 cards[1].querySelector(".model-controls-heading .eyebrow").textContent="PARAMETRI NFE · V IN Ry";
 cards[1].querySelector(".model-controls-heading p").textContent="Nel modello NFE del silicio V3 e V8 sono modificabili; gli altri form factor sono posti a zero.";
 const priorNfe=["-0.2241","0.0551"];
 cards[1].querySelector('label[for="modelV111"]').innerHTML='Fattore V<sub>3</sub> (Ry)<input id="modelV111" type="number" step="0.001" value="-0.2241">';
 cards[1].querySelector('label[for="modelV200"]').innerHTML='Fattore V<sub>8</sub> (Ry)<input id="modelV200" type="number" step="0.001" value="0.0551">';
 $("modelV111").value=priorNfe[0];$("modelV200").value=priorNfe[1];cards[1].dataset.siInitialized="true";
 const priorPP=["-0.2241","0.0551","0.0724"];
 cards[3].querySelector(".model-controls").style.display="";
 cards[3].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRI DEL PSEUDOPOTENZIALE</div><p>Form factor in Ry per i gusci del reticolo diamante.</p></div></div><div class="model-inputs"><label for="siPPV3">V<sub>3</sub> (Ry)<input id="siPPV3" type="number" step="0.001" value="-0.2241"></label><label for="siPPV8">V<sub>8</sub> (Ry)<input id="siPPV8" type="number" step="0.001" value="0.0551"></label><label for="siPPV11">V<sub>11</sub> (Ry)<input id="siPPV11" type="number" step="0.001" value="0.0724"></label></div>';
 $("siPPV3").value=priorPP[0];$("siPPV8").value=priorPP[1];$("siPPV11").value=priorPP[2];cards[3].dataset.siInitialized="true";
 applyMaterialModelSettings("Si",MATERIAL_MODEL_DEFAULTS.Si);
 document.querySelectorAll(".tb-inputs input").forEach(input=>{input.disabled=false;});
 cards[2].querySelector(".model-controls").style.display="";

 document.querySelector("#aluminumVisuals article:nth-child(2) p").textContent="Reticolo reciproco "+m.reciprocal.bravais+" · "+m.reciprocal.zone;
 document.querySelector("#aluminumVisuals .lattice-parameter>span").textContent="GEOMETRIA RILASSATA · CELLA CONVENZIONALE";
 document.querySelector("#aluminumVisuals .lattice-grid").innerHTML="<span><i>a</i><b>"+a.toFixed(3).replace(".",",")+" Å</b></span><span><i>b</i><b>"+a.toFixed(3).replace(".",",")+" Å</b></span><span><i>c</i><b>"+a.toFixed(3).replace(".",",")+" Å</b></span><span><i>α</i><b>90°</b></span><span><i>β</i><b>90°</b></span><span><i>γ</i><b>90°</b></span>";
 document.querySelector(".al-summary>.eyebrow").textContent=m.source+" · Si PURO";
 $("alParameters").innerHTML='<div class="property"><span>STRUTTURA CRISTALLINA</span><b>'+m.structure.name+' · '+s.bravais+'</b></div><div class="property"><span>GRUPPO SPAZIALE</span><b>'+s.spaceGroup+' ('+s.spaceGroupNumber+')</b></div><div class="property"><span>DENSITÀ</span><b>'+s.densityGcm3.toFixed(2).replace(".",",")+' g/cm³</b></div><div class="property"><span>PARAMETRO RETICOLARE CUBICO a</span><b>'+a.toFixed(3).replace(".",",")+' Å</b></div><div class="property"><span>GAP DFT AFLOW</span><b>'+s.bandGapEv.toFixed(2).replace(".",",")+' eV</b></div>';
 document.querySelector(".band-workspace>.eyebrow").innerHTML="BAND STRUCTURE · Si PURO";
 $("dftRecordSummary").innerHTML="Bande DFT calcolate da AFLOWLIB, usate come confronto teorico con i metodi studiati a lezione. <span class='kpath-label'>Percorso dei punti ad alta simmetria:</span> Γ → X → W → K → Γ → L → U → W → L → K.";
 drawAluminumViews(a,"Si");renderSiliconModels(m.bandPath,a,m.pointsPerSegment);
 fetch(m.dftData).then(r=>r.json()).then(data=>{const route=buildFccBandPath(m.bandPath,a,m.pointsPerSegment),xs=route.points.filter(p=>p.k).map(p=>p.x);data.bands=data.bands.map(b=>b.map((p,i)=>[xs[i],p[1]]));data.xticks=route.ticks.map(t=>t.x);data.xlabels=route.ticks.map(t=>t.label);data.xrange=route.range;plotBands(data,"dftBandChart");}).catch(()=>{$("dftBandChart").innerHTML='<div class="empty-state">Dati DFT AFLOW non disponibili.</div>';});
}


async function openNaClPage(){
 const version=++materialPageVersion,a=5.668,route=["\\Gamma-X","X-W","W-K","K-\\Gamma","\\Gamma-L","L-U","U-W","W-L","L-K"];
 currentBandMaterial="NaCl";currentElement=ELEMENTS.find(e=>e[0]==="Na");aluminumLatticeConstant=a;currentAlKPath=route;currentAlKPointsPerSegment=20;
 restoreAlModelPresentation();clearLatticeCaption();clearBePseudoCaption();document.querySelector("#naclIonicOffset")?.remove();document.querySelector(".si-model-controls")?.remove();
 $("materialSymbol").textContent="NaCl";$("materialName").textContent="Cloruro di sodio";$("materialAtomicNumber").textContent="11 · 17";$("materialStamp").textContent="NaCl";$("materialValence").textContent="8 elettroni di valenza · Na⁺Cl⁻";$("materialValence").classList.remove("hidden");
 switchView("material");$("aluminumVisuals").classList.remove("hidden");
 document.querySelector("#aluminumVisuals article:first-child h2").textContent="NaCl · struttura rock salt (FCC + base)";
 document.querySelector("#aluminumVisuals article:nth-child(2) p").textContent="Reticolo reciproco BCC · prima zona di Brillouin a ottaedro troncato.";
 document.querySelector("#aluminumVisuals .lattice-parameter>span").textContent="GEOMETRIA RILASSATA · CELLA CUBICA CONVENZIONALE";
 document.querySelector("#aluminumVisuals .lattice-grid").innerHTML=["a","b","c"].map(k=>"<span><i>"+k+"</i><b>5,668 Å</b></span>").join("")+["α","β","γ"].map(k=>"<span><i>"+k+"</i><b>90°</b></span>").join("");
 document.querySelector("#aluminumVisuals .lattice-parameter").insertAdjacentHTML("beforeend",'<small class="model-intro">Cella convenzionale cF8: quattro siti FCC di Cl e quattro di Na.</small>');
 document.querySelector(".al-summary>.eyebrow").textContent="AFLOW LIB1 · NaCl · ROCK SALT";document.querySelector(".band-workspace>.eyebrow").textContent="BAND STRUCTURE · NaCl";
 $("alParameters").innerHTML='<div class="property"><span>STRUTTURA CRISTALLINA</span><b>Rock salt · FCC con base Na/Cl (cF8)</b></div><div class="property"><span>GRUPPO SPAZIALE</span><b>Fm-3m (225)</b></div><div class="property"><span>DENSITÀ AFLOW</span><b>2,132 g/cm³</b></div><div class="property"><span>PARAMETRO RETICOLARE CUBICO a</span><b>5,668 Å</b></div><div class="property"><span>GAP DFT AFLOW</span><b>5,05 eV · diretto</b></div><div class="property"><span>ATOMI PER CELLA CONVENZIONALE</span><b>8 · 4 Na + 4 Cl</b></div><div class="property"><span>MASSA EFFICACE INIZIALE m*/mₑ</span><b>1,00 · regolabile</b></div>';
 $("dftRecordSummary").innerHTML='Bande DFT AFLOWLIB per il cloruro di sodio, calcolate con PAW-PBE; confronto teorico con i modelli studiati a lezione. <span class="kpath-label">Percorso AFLOW:</span> Γ → X → W → K → Γ → L → U → W → L → K.';
 const cards=document.querySelectorAll(".band-model-card");
 cards[0].querySelector(".model-caption").textContent="Baseline a potenziale nullo: l’elettrone libero non apre un gap e non può descrivere da solo l’isolamento di NaCl.";
 cards[1].querySelector(".model-intro").textContent="NFE ionico: il fattore di struttura Na/Cl seleziona gli accoppiamenti reciproci; V₁₁₁ e V₂₀₀ regolano il potenziale efficace e il gap.";
 cards[2].querySelector("h3").textContent="Tight Binding · NaCl";cards[2].querySelector(".model-intro").textContent="Modello sp³ Slater–Koster FCC a primi vicini con separazione onsite tra i sottoreticoli ionici; il parametro Δ ionico apre il gap ed è regolabile.";cards[2].querySelector(".model-controls").insertAdjacentHTML("beforeend",'<label>Separazione onsite ionica Δ (eV)<input id="naclIonicOffset" type="number" step="0.5" min="0" max="14" value="10"></label>');$("naclIonicOffset").addEventListener("change",updateTheoreticalBands);
 cards[3].querySelector("h3").textContent="Pseudopotenziale · NaCl";cards[3].querySelector(".model-intro").textContent="Pseudopotenziale ionico efficace in onde piane, con fattore di struttura Na/Cl; il raggio del core regola l’accoppiamento tra le onde.";
 applyMaterialModelSettings("NaCl",MATERIAL_MODEL_DEFAULTS.NaCl);
 $("dftBandChart").innerHTML='<div class="empty-state"><span class="loader"></span> Caricamento bande DFT AFLOW…</div>';
 await new Promise(resolve=>{let n=0;const wait=()=>window.Plotly?resolve():n++>80?resolve():setTimeout(wait,100);wait();});
 if(version!==materialPageVersion)return;
 renderSiliconModels(route,a,12,4);currentBandMaterial="NaCl";drawAluminumViews(a,"NaCl");
 try{
  const response=await fetch("/data/materials/nacl-bands.json");if(!response.ok)throw Error("Dati DFT AFLOW non raggiungibili");
  const data=await response.json();if(version!==materialPageVersion)return;
  const path=buildFccBandPath(route,a,80),st=data.xticks,tt=path.ticks.map(t=>t.x);
  const map=x=>{let i=0;while(i<st.length-2&&x>st[i+1])i++;const f=(x-st[i])/(st[i+1]-st[i]);return tt[i]+f*(tt[i+1]-tt[i]);};
  data.bands=data.bands.map(b=>b.map(p=>[map(p[0]),p[1]]));data.xticks=tt;data.xlabels=path.ticks.map(t=>t.label);data.xrange=path.range;
  if(!plotBands(data,"dftBandChart"))throw Error("Formato bande DFT non riconosciuto");
 }catch(e){if(version===materialPageVersion)$("dftBandChart").innerHTML='<div class="empty-state">Bande DFT NaCl non caricate: '+escapeHtml(e.message)+'</div>';}
}

async function openDiamondPage(){
 const version=++materialPageVersion,a=3.567,mass=12.011,auid="aflow:46f047ea47bfccce";
 currentBandMaterial="C";currentElement=ELEMENTS.find(e=>e[0]==="C");aluminumLatticeConstant=a;
 currentAlKPath=["\\\\Gamma-X","X-W","W-K","K-\\\\Gamma","\\\\Gamma-L","L-U","U-W","W-L","L-K"];currentAlKPointsPerSegment=128;
 restoreAlModelPresentation();clearLatticeCaption();clearBePseudoCaption();document.querySelector(".si-model-controls")?.remove();
 $("materialSymbol").textContent="C";$("materialName").textContent="Carbonio";$("materialAtomicNumber").textContent="6";$("materialStamp").textContent="C";
 $("materialValence").textContent="4 elettroni di valenza · [He] 2s² 2p²";$("materialValence").classList.remove("hidden");
 switchView("material");$("aluminumVisuals").classList.remove("hidden");
 document.querySelector("#aluminumVisuals article:first-child h2").textContent="Carbonio · diamante (FCC + base di due atomi)";
 document.querySelector("#aluminumVisuals article:nth-child(2) p").textContent="Reticolo reciproco BCC · prima zona di Brillouin a ottaedro troncato.";
 document.querySelector("#aluminumVisuals .lattice-parameter>span").textContent="GEOMETRIA RILASSATA · CELLA CUBICA CONVENZIONALE";
 document.querySelector("#aluminumVisuals .lattice-grid").innerHTML=["a","b","c"].map(k=>"<span><i>"+k+"</i><b>3,567 Å</b></span>").join("")+["α","β","γ"].map(k=>"<span><i>"+k+"</i><b>90°</b></span>").join("");
 document.querySelector("#aluminumVisuals .lattice-parameter").insertAdjacentHTML("beforeend",'<small class="model-intro">Cella convenzionale FCC con base del diamante: 8 atomi di C.</small>');
 document.querySelector(".al-summary>.eyebrow").textContent="AFLOW LIB1 · CARBONIO · DIAMANTE";
 document.querySelector(".band-workspace>.eyebrow").textContent="BAND STRUCTURE · C · DIAMANTE";
 $("alParameters").innerHTML='<div class="property"><span>STRUTTURA CRISTALLINA</span><b>Diamante · FCC con base doppia (cF8)</b></div><div class="property"><span>GRUPPO SPAZIALE</span><b>Fd-3m (227)</b></div><div class="property"><span>DENSITÀ AFLOW</span><b>3,514 g/cm³</b></div><div class="property"><span>PARAMETRO RETICOLARE CUBICO a</span><b>3,567 Å</b></div><div class="property"><span>GAP DFT AFLOW</span><b>4,19 eV · indiretto</b></div><div class="property"><span>ATOMI PER CELLA CONVENZIONALE</span><b>8 · base del diamante</b></div><div class="property"><span>MASSA EFFICACE INIZIALE m*/mₑ</span><b>1,00 · regolabile nei modelli</b></div>';
 $("dftRecordSummary").innerHTML="Bande DFT AFLOWLIB per il diamante, calcolate con GGA; confronto teorico con i modelli studiati a lezione. <span class='kpath-label'>Percorso AFLOW:</span> Γ → X → W → K → Γ → L → U → W → L → K.";
 const cards=document.querySelectorAll(".band-model-card");
 cards[0].querySelector(".model-caption").textContent="Reticolo vuoto FCC: bande paraboliche ripiegate nella zona di Brillouin del diamante.";
 cards[1].querySelector(".model-intro").textContent="Modello NFE a onde piane sul reticolo FCC. I form factor iniziali V3 = −0,21 Ry, V8 = 0,04 Ry e V11 = 0,08 Ry sono parametri didattici regolabili.";
 cards[1].querySelector(".model-controls-heading .eyebrow").textContent="PARAMETRI NFE · V IN Ry";
 cards[1].querySelector(".model-controls-heading p").textContent="Form factor del potenziale periodico del diamante.";
 cards[1].querySelector('label[for="modelV111"]').innerHTML='Fattore V<sub>3</sub> (Ry)<input id="modelV111" type="number" step="0.001" value="-0.210">';
 cards[1].querySelector('label[for="modelV200"]').innerHTML='Fattore V<sub>8</sub> (Ry)<input id="modelV200" type="number" step="0.001" value="0.040">';
 cards[2].querySelector("h3").textContent="Tight Binding · diamante";
 cards[2].querySelector(".model-intro").textContent="Modello sp³ Slater–Koster ortogonale sul reticolo diamante a primi vicini; onsite e integrali di hopping sono regolabili.";
 cards[2].querySelector(".model-caption").textContent="Modello didattico sp³ a due sottoreticoli FCC. I parametri sono regolabili e il riferimento energetico è stimato dal modello.";
 cards[3].querySelector("h3").textContent="Pseudopotenziale · diamante";
 cards[3].querySelector(".model-intro").textContent="Pseudopotenziale locale in base di onde piane, con valenza Z = 4 e raggio del core regolabile.";
 const diamondPseudoCaption=cards[3].querySelector(".model-caption")||document.createElement("p");diamondPseudoCaption.classList.add("model-caption");diamondPseudoCaption.textContent="Potenziale locale di Ashcroft; il raggio iniziale è un parametro didattico regolabile.";if(!diamondPseudoCaption.parentElement)cards[3].appendChild(diamondPseudoCaption);
 applyMaterialModelSettings("C",MATERIAL_MODEL_DEFAULTS.C);
 $("dftBandChart").innerHTML='<div class="empty-state"><span class="loader"></span> Caricamento bande DFT AFLOW del diamante…</div>';
 try{
  await new Promise((resolve,reject)=>{let attempts=0;const start=()=>{if(window.Plotly){resolve();return;}if(attempts++>80){reject(new Error("Libreria dei grafici non caricata"));return;}setTimeout(start,100);};start();});
  renderSiliconModels(currentAlKPath,a,6,4);currentBandMaterial="C";
  setTimeout(()=>{try{drawAluminumViews(a,"C");}catch(viewError){console.error("Diamond cell visualization failed",viewError);}},0);
 }catch(modelError){console.error("Diamond chart initialization failed",modelError);["alCell3d","alBz3d","emptyLatticeChart","nearlyFreeChart","tightBindingChart","pseudoPotentialChart"].forEach(id=>{const chart=$(id);if(chart)chart.innerHTML='<div class="empty-state">Grafico non disponibile: '+escapeHtml(modelError.message)+'</div>';});}
 try{
  const response=await fetch("/data/materials/diamond-bands.json",{cache:"no-store"});
  if(!response.ok)throw new Error("File delle bande AFLOW non raggiungibile (HTTP "+response.status+")");
  const data=await response.json();
  if(version!==materialPageVersion)return;
  if(!Array.isArray(data.bands)||!data.bands.length)throw new Error("Il file AFLOW non contiene bande");
  const route=buildFccBandPath(currentAlKPath,a,80),sourceTicks=data.xticks||[],targetTicks=route.ticks.map(t=>t.x);
  if(sourceTicks.length!==targetTicks.length)throw new Error("Il percorso AFLOW non coincide con quello visualizzato");
  const remapX=x=>{
   for(let i=0;i<sourceTicks.length-1;i++){
    if(x<=sourceTicks[i+1]+1e-8){
     const width=sourceTicks[i+1]-sourceTicks[i],fraction=width?Math.max(0,Math.min(1,(x-sourceTicks[i])/width)):0;
     return targetTicks[i]+fraction*(targetTicks[i+1]-targetTicks[i]);
    }
   }
   return targetTicks[targetTicks.length-1];
  };
  data.bands=data.bands.map(band=>band.map(point=>[remapX(point[0]),point[1]]));
  data.xticks=targetTicks;data.xlabels=route.ticks.map(t=>t.label);data.xrange=route.range;
  if(plotBands(data,"dftBandChart"))return;
  throw new Error("Formato delle bande AFLOW non riconosciuto");
 }catch(error){if(version===materialPageVersion)$("dftBandChart").innerHTML='<div class="empty-state">Bande DFT AFLOW del diamante non caricate: '+escapeHtml(error.message)+'</div>';}
}


const BCC_KPOINTS={"Γ":[0,0,0],"H":[1,0,0],"N":[.5,.5,0],"P":[.5,.5,.5]};

const BERYLLIUM={
 name:"Berillio",symbol:"Be",atomicNumber:4,valence:2,configuration:"[He] 2s²",
 a:2.264304,c:3.567774,density:1.88935,cOverA:1.57566,spaceGroup:"P6₃/mmc",spaceGroupNumber:194,
 auid:"aflow:d1a7f23f40ae06fc",aurl:"aflowlib.duke.edu:AFLOWDATA/LIB1_RAW/Be:PAW_PBE:06Sep2000/A3",
 source:"AFLOW LIB1 · PAW-PBE",mass:9.0121831,elMass:1,v1:-0.32,v2:0.10,es:-7.2,ep:-1.9,tpar:-0.62,tinter:0.42,rc:1.0,
 bandPath:["\\Gamma-M","M-K","K-\\Gamma","\\Gamma-A","A-L","L-H","H-A"]
};
const HCP_KPOINTS={"Γ":[0,0,0],"M":[.5,0,0],"K":[1/3,1/3,0],"A":[0,0,.5],"L":[.5,0,.5],"H":[1/3,1/3,.5]};
const HCP_SEGMENTS=[["Γ","M",false],["M","K",false],["K","Γ",false],["Γ","A",false],["A","L",false],["L","H",false],["H","A",false]];
function hcpReciprocalVector(f,a,c){
 return [2*Math.PI*f[0]/a,(2*Math.PI*f[0]/Math.sqrt(3)+4*Math.PI*f[1]/Math.sqrt(3))/a,2*Math.PI*f[2]/c];
}
function buildHcpBandPath(a,c,nkpts=20){
 const count=Math.max(6,Math.min(128,Number(nkpts)||20)),points=[],ticks=[],separators=[];
 const scale=2*Math.PI/a,gap=.16*scale;let distance=0;
 const add=(label,x)=>{if(!ticks.length||ticks[ticks.length-1].label!==label||Math.abs(ticks[ticks.length-1].x-x)>1e-8)ticks.push({label,x});};
 for(const [start,end,breakBefore] of HCP_SEGMENTS){
  if(breakBefore){distance+=gap;points.push({x:null,k:null,frac:null});separators.push(distance-gap/2);}
  add(start,distance);
  const p=HCP_KPOINTS[start],q=HCP_KPOINTS[end],delta=q.map((v,i)=>v-p[i]),k0=hcpReciprocalVector(p,a,c),k1=hcpReciprocalVector(q,a,c),length=Math.hypot(...k1.map((v,i)=>v-k0[i]));
  for(let n=0;n<count;n++){const t=n/(count-1),frac=p.map((v,i)=>v+delta[i]*t);points.push({x:distance+t*length,k:hcpReciprocalVector(frac,a,c),frac});}
  distance+=length;add(end,distance);
 }
 return {points,ticks,separators,range:[0,distance]};
}
function buildHcpReciprocalBasis(a,c,maxNorm=3){
 const out=[];for(let h=-2;h<=2;h++)for(let k=-2;k<=2;k++)for(let l=-1;l<=1;l++)if(h*h+k*k+l*l<=maxNorm)out.push([h,k,l]);
 return out.sort((u,v)=>{const a1=hcpReciprocalVector(u,a,c),b1=hcpReciprocalVector(v,a,c);return a1.reduce((s,x)=>s+x*x,0)-b1.reduce((s,x)=>s+x*x,0);});
}
function hcpPlaneWaveHamiltonian(k,a,c,basis,v1,v2,rc=null){
 const h=Array.from({length:basis.length},()=>Array(basis.length).fill(0)),volume=Math.sqrt(3)*a*a*c/2;
 const g=basis.map(v=>hcpReciprocalVector(v,a,c));
 const shells=[];
 for(let i=0;i<g.length;i++)for(let j=0;j<i;j++){const q2=g[i].reduce((s,x,n)=>s+(x-g[j][n])**2,0);if(q2>1e-7&&!shells.some(x=>Math.abs(x-q2)<1e-4))shells.push(q2);}
 shells.sort((x,y)=>x-y);
 for(let i=0;i<basis.length;i++)for(let j=0;j<basis.length;j++){
  const wave=k.map((x,n)=>x+g[i][n]),q=g[i].map((x,n)=>x-g[j][n]),q2=q.reduce((s,x)=>s+x*x,0);
  if(i===j)h[i][j]=3.80998212*wave.reduce((s,x)=>s+x*x,0);
  else if(rc!==null&&q2>0)h[i][j]=-4*Math.PI*2*14.399645478/(volume*q2)*Math.cos(Math.sqrt(q2)*rc*0.529177210903);
  else if(shells.length){const shell=shells.findIndex(x=>Math.abs(x-q2)<1e-4);h[i][j]=shell===0?v1:shell===1?v2:0;}
 }
 return h;
}
function drawHcpViews(a,c,symbol){
 const a1=[a,0],a2=[-.5*a,Math.sqrt(3)*.5*a],base=[[0,0],[a1[0],a1[1]],[a2[0],a2[1]],[a1[0]+a2[0],a1[1]+a2[1]]],mid=[(a1[0]+a2[0])/2,(a1[1]+a2[1])/2];
 const corners=[];for(const z of [-c/2,c/2])for(const p of base)corners.push([p[0]-mid[0],p[1]-mid[1],z]);
 const edges=[];for(let z=0;z<2;z++){const off=z*4;for(let i=0;i<4;i++)edges.push([off+i,off+(i+1)%4]);}
 for(let i=0;i<4;i++)edges.push([i,i+4]);
 const x=[],y=[],z=[];for(const [i,j] of edges){x.push(corners[i][0],corners[j][0],null);y.push(corners[i][1],corners[j][1],null);z.push(corners[i][2],corners[j][2],null);}
 const inside=[(2/3)*a1[0]+(1/3)*a2[0]-mid[0],(2/3)*a1[1]+(1/3)*a2[1]-mid[1],0];
 Plotly.newPlot("alCell3d",[
  {type:"scatter3d",mode:"lines",x,y,z,line:{color:"#b7ef55",width:5},hoverinfo:"skip",name:"Cella esagonale primitiva HCP"},
  {type:"scatter3d",mode:"markers",x:corners.map(p=>p[0]).concat([inside[0]]),y:corners.map(p=>p[1]).concat([inside[1]]),z:corners.map(p=>p[2]).concat([inside[2]]),marker:{size:7,color:"#79b9ff",line:{color:"#eaf2f8",width:1}},name:symbol+" · 2 atomi/cella"}
 ],{margin:{l:0,r:0,t:0,b:0},paper_bgcolor:"#111821",scene:{aspectmode:"data",xaxis:{title:"x (Å)"},yaxis:{title:"y (Å)"},zaxis:{title:"z (Å)"}}},{responsive:true,displaylogo:false});
 const radius=4*Math.PI/(3*a),verts=[];for(const zz of [-Math.PI/c,Math.PI/c])for(let n=0;n<6;n++){const angle=n*Math.PI/3;verts.push([radius*Math.cos(angle),radius*Math.sin(angle),zz]);}
 const ii=[],jj=[],kk=[];for(let n=1;n<5;n++){ii.push(0);jj.push(n);kk.push(n+1);ii.push(6);jj.push(6+n+1);kk.push(6+n);}
 for(let n=0;n<6;n++){const m=(n+1)%6;ii.push(n);jj.push(m);kk.push(m+6);ii.push(n);jj.push(m+6);kk.push(n+6);}
 Plotly.newPlot("alBz3d",[
  {type:"mesh3d",x:verts.map(v=>v[0]),y:verts.map(v=>v[1]),z:verts.map(v=>v[2]),i:ii,j:jj,k:kk,opacity:.58,color:"#7cae56",flatshading:true,name:"1BZ · prisma esagonale"},
  {type:"scatter3d",mode:"markers+text",x:[0],y:[0],z:[0],text:["Γ"],textposition:"top center",marker:{size:4,color:"#fff"},name:"Γ"}
 ],{margin:{l:0,r:0,t:0,b:0},paper_bgcolor:"#111821",scene:{aspectmode:"data",xaxis:{title:"kx (Å⁻¹)"},yaxis:{title:"ky (Å⁻¹)"},zaxis:{title:"kz (Å⁻¹)"}}},{responsive:true,displaylogo:false});
}
function hcpTightBindingBands(frac,p){
 const u=frac[0],v=frac[1],w=frac[2],f=Math.cos(2*Math.PI*u)+Math.cos(2*Math.PI*v)+Math.cos(2*Math.PI*(u-v));
 const sf=Math.sqrt(Math.max(0,3+2*Math.cos(2*Math.PI*u)+2*Math.cos(2*Math.PI*v)+2*Math.cos(2*Math.PI*(u-v))));
 const es=p.es+2*p.tpar*f,ep=p.ep+p.tpar*f,ds=p.tinter*2*Math.cos(Math.PI*w)*sf,dp=p.tinter*.55*2*Math.cos(Math.PI*w)*sf;
 return [es-ds,es+ds,ep-dp,ep+dp].sort((a,b)=>a-b);
}
function hcpModelReference(energies,occupied=2){
 const valence=[],conduction=[];for(const row of energies)if(row){if(row.length>occupied){valence.push(row[occupied-1]);conduction.push(row[occupied]);}}
 return valence.length?(Math.max(...valence)+Math.min(...conduction))/2:0;
}
function renderHcpModels(m){
 const route=buildHcpBandPath(m.a,m.c,20),basis=buildHcpReciprocalBasis(m.a,m.c,3);
 const value=(id,fallback)=>{const input=$(id);return input&&input.value!==""?Number(input.value):fallback;};
 const p={mass:Math.max(.1,value("beElMass",m.elMass)),v1:value("beV1",m.v1),v2:value("beV2",m.v2),es:value("beEs",m.es),ep:value("beEp",m.ep),tpar:value("beTpar",m.tpar),tinter:value("beTinter",m.tinter),rc:value("beRc",m.rc)};
 const energies=[[],[],[],[]],efree=3.80998212/p.mass*Math.pow(3*Math.PI*Math.PI*(4/(Math.sqrt(3)*m.a*m.a*m.c)),2/3);
 for(const point of route.points){
  if(!point.k){energies.forEach(x=>x.push(null));continue;}
  const free=basis.map(g=>{const gv=hcpReciprocalVector(g,m.a,m.c);return 3.80998212/p.mass*point.k.map((v,i)=>v+gv[i]).reduce((s,v)=>s+v*v,0);}).sort((x,y)=>x-y);
  const nfe=symmetricEigenvalues(hcpPlaneWaveHamiltonian(point.k,m.a,m.c,basis,p.v1,p.v2));
  const pp=symmetricEigenvalues(hcpPlaneWaveHamiltonian(point.k,m.a,m.c,basis,0,0,p.rc));
  const tb=hcpTightBindingBands(point.frac,p);
  [free,nfe,tb,pp].forEach((bandSet,i)=>energies[i].push(bandSet));
 }
 const refs=[efree,hcpModelReference(energies[1]),hcpModelReference(energies[2]),hcpModelReference(energies[3])];
 const ids=["emptyLatticeChart","nearlyFreeChart","tightBindingChart","pseudoPotentialChart"],colors=["#76d8d1","#b7ef55","#f0a36d","#c49bff"];
 ids.forEach((id,mi)=>{
  const count=Math.max(...energies[mi].filter(Boolean).map(x=>x.length));
  const curves=Array.from({length:count},(_,bi)=>({x:route.points.map((pt,i)=>pt?.k?pt.x:null),y:energies[mi].map(e=>e?e[bi]-refs[mi]:null)}));
  renderModelChart(id,curves,route,colors[mi]);
 });
}
async function openBerylliumPage(){
 const pageVersion=++materialPageVersion;
 const m=BERYLLIUM,a=m.a,c=m.c;currentBandMaterial="Be";currentElement=ELEMENTS.find(e=>e[0]==="Be");aluminumLatticeConstant=a;clearBePseudoCaption();
 currentAlKPath=m.bandPath;currentAlKPointsPerSegment=128;
 $("materialSymbol").textContent="Be";$("materialName").textContent=m.name;$("materialAtomicNumber").textContent=String(m.atomicNumber);$("materialStamp").textContent="Be";
 $("materialValence").textContent="2 elettroni di valenza · "+m.configuration;$("materialValence").classList.remove("hidden");
 switchView("material");$("aluminumVisuals").classList.remove("hidden");
 document.querySelector("#aluminumVisuals article:first-child h2").textContent="Berillio · struttura HCP";
 document.querySelector("#aluminumVisuals article:nth-child(2) p").textContent="Reticolo reciproco esagonale · prima zona di Brillouin a prisma esagonale.";
 document.querySelector("#aluminumVisuals .lattice-parameter>span").textContent="GEOMETRIA RILASSATA · CELLA ESAGONALE HCP";
 clearLatticeCaption();
 document.querySelector("#aluminumVisuals .lattice-grid").innerHTML='<span><i>a</i><b>'+a.toFixed(4).replace(".",",")+' Å</b></span><span><i>b</i><b>'+a.toFixed(4).replace(".",",")+' Å</b></span><span><i>c</i><b>'+c.toFixed(4).replace(".",",")+' Å</b></span><span><i>α</i><b>90°</b></span><span><i>β</i><b>90°</b></span><span><i>γ</i><b>120°</b></span>';
 document.querySelector("#aluminumVisuals .lattice-parameter").insertAdjacentHTML("beforeend",'<small class="model-intro">Cella HCP con base di due atomi · rapporto c/a = '+m.cOverA.toFixed(3).replace(".",",")+'.</small>');
 document.querySelector(".al-summary>.eyebrow").textContent=m.source+" · BERILLIO PURO";
 $("alParameters").innerHTML='<div class="property"><span>STRUTTURA CRISTALLINA</span><b>HCP · esagonale compatta (hP2)</b></div><div class="property"><span>GRUPPO SPAZIALE</span><b>'+m.spaceGroup+' ('+m.spaceGroupNumber+')</b></div><div class="property"><span>DENSITÀ AFLOW</span><b>'+m.density.toFixed(3).replace(".",",")+' g/cm³</b></div><div class="property"><span>PARAMETRI RETICOLARI</span><b>a = b = '+a.toFixed(4).replace(".",",")+' Å · c = '+c.toFixed(4).replace(".",",")+' Å</b></div><div class="property"><span>RAPPORTO c/a</span><b>'+m.cOverA.toFixed(5).replace(".",",")+'</b></div><div class="property"><span>ATOMI PER CELLA</span><b>2 · base HCP</b></div><div class="property"><span>MASSA EFFICACE INIZIALE m*/mₑ</span><b>1,00 · regolabile nel modello EL</b></div>';
 document.querySelector(".band-workspace>.eyebrow").textContent="BAND STRUCTURE · Be PURO";
 $("dftRecordSummary").innerHTML="Bande DFT AFLOWLIB per il berillio HCP, funzionale PAW-PBE; sono usate come confronto con i metodi studiati a lezione. <span class='kpath-label'>Percorso AFLOW:</span> Γ → M → K → Γ → A → L → H → A.";
 const cards=document.querySelectorAll(".band-model-card");
 cards[0].querySelector(".model-caption").textContent="Elettroni liberi ripiegati nella zona di Brillouin HCP. La massa efficace è regolabile; il livello di Fermi deriva dalla densità elettronica.";
 cards[0].querySelector("h3").textContent="Reticolo vuoto · HCP";
 let controls=cards[0].querySelector(".model-controls");if(!controls){controls=document.createElement("div");controls.className="model-controls";$("emptyLatticeChart").before(controls);}
 controls.innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRO EL</div><p>Massa efficace relativa alla massa dell’elettrone.</p></div></div><div class="model-inputs"><label>Massa efficace m*/mₑ<input id="beElMass" type="number" step="0.05" min="0.1" max="5" value="'+m.elMass+'"></label></div>';
 cards[1].querySelector("h3").textContent="Elettrone quasi libero · HCP";
 cards[1].querySelector(".band-model-heading .model-intro").textContent="Base di onde piane sul reticolo reciproco esagonale. Il potenziale locale è limitato ai primi due gusci; V₁ e V₂ sono regolabili in eV.";
 cards[1].querySelectorAll(".model-intro")[1]?.remove();
 cards[1].querySelector(".model-controls").style.display="";
 cards[1].querySelector(".model-controls-heading .eyebrow").textContent="PARAMETRI NFE · V IN eV";
 cards[1].querySelector(".model-controls-heading p").textContent="Coefficienti di Fourier dei primi due gusci del reticolo HCP.";
 cards[1].querySelector(".model-controls .model-inputs").innerHTML='<label>V₁ (eV)<input id="beV1" type="number" step="0.01" value="'+m.v1+'"></label><label>V₂ (eV)<input id="beV2" type="number" step="0.01" value="'+m.v2+'"></label>';
 cards[1].querySelector(".model-energy-reference").textContent="NFE HCP a 27 onde piane; i coefficienti sono parametri didattici regolabili, non un fit DFT.";
 cards[2].querySelector("h3").textContent="Tight Binding · sp HCP";
 cards[2].querySelector(".model-intro").textContent="Modello didattico a due sottoreticoli con bande s e p efficaci e interazioni entro piano e tra piani.";
 cards[2].querySelector(".model-controls").style.display="";
 cards[2].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRI TIGHT BINDING</div><p>Energie onsite e hopping efficaci, regolabili in eV.</p></div></div><div class="model-inputs"><label>Onsite εₛ (eV)<input id="beEs" type="number" step="0.1" value="'+m.es+'"></label><label>Onsite εₚ (eV)<input id="beEp" type="number" step="0.1" value="'+m.ep+'"></label><label>Hopping piano t∥ (eV)<input id="beTpar" type="number" step="0.05" value="'+m.tpar+'"></label><label>Hopping tra piani t⊥ (eV)<input id="beTinter" type="number" step="0.05" value="'+m.tinter+'"></label></div>';
 cards[2].querySelector(".model-caption").textContent="Modello sp efficace con due atomi per cella HCP. Le quattro bande s/p derivano dai due sottoreticoli; i parametri iniziali sono qualitativi e modificabili.";
 cards[3].querySelector("h3").textContent="Pseudopotenziale · Be";
 cards[3].querySelector(".model-intro").textContent="Pseudopotenziale locale di Ashcroft a core vuoto, con valenza Z = 2 e base di onde piane.";
 cards[3].querySelector(".model-controls").style.display="";
 cards[3].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRO DEL PSEUDOPOTENZIALE</div><p>Raggio del core vuoto di Ashcroft; Z = 2.</p></div></div><div class="model-inputs"><label>Raggio core rᶜ (a₀)<input id="beRc" type="number" step="0.05" min="0.2" max="2.5" value="'+m.rc+'"></label></div>';
 let ppCaption=cards[3].querySelector(".model-caption");if(!ppCaption){ppCaption=document.createElement("p");ppCaption.className="model-caption";$("pseudoPotentialChart").after(ppCaption);}ppCaption.textContent="Il potenziale locale usa V(q) ∝ −Z cos(qrᶜ)/q²; il raggio iniziale è un valore didattico regolabile.";
 document.querySelectorAll(".tb-inputs input").forEach(input=>{input.disabled=true;});
 drawHcpViews(a,c,"Be");renderHcpModels(m);
 ["beElMass","beV1","beV2","beEs","beEp","beTpar","beTinter","beRc"].forEach(id=>$(id)?.addEventListener("input",()=>renderHcpModels(m)));
 $("dftBandChart").innerHTML='<div class="empty-state"><span class="loader"></span> Caricamento delle bande AFLOWLIB…</div>';
 try{
  const raw=await fetch("/data/be-aflow-bands.json").then(response=>{if(!response.ok)throw new Error("Archivio DFT AFLOW non disponibile.");return response.json();});
  if(pageVersion!==materialPageVersion)return;
  const route=buildHcpBandPath(a,c,Math.round(raw.n_kpoints/9)),points=route.points.filter(point=>point.k),dftRows=raw.bands.slice(0,points.length);
  if(dftRows.length!==points.length)throw new Error("I campioni DFT AFLOW non coprono il percorso fino ad A.");
  const bands=Array.from({length:raw.n_bands},(_,band)=>dftRows.map((row,index)=>[points[index].x,row[band]-raw.fermi_eV]));
  if(!plotBands({bands,xticks:route.ticks.map(t=>t.x),xlabels:route.ticks.map(t=>t.label),xrange:route.range},"dftBandChart"))throw new Error("Dati di banda AFLOW non leggibili.");
 }catch(error){$("dftBandChart").innerHTML='<div class="empty-state">Bande AFLOW non disponibili: '+escapeHtml(error.message)+' · i modelli calcolati restano disponibili.</div>';}
}

const ALKALI_MATERIALS={
 Li:{name:"Litio",atomicNumber:3,valence:1,configuration:"[He] 2s¹",a:3.4379,density:.5673,auid:"aflow:193eebfe3ebfae77",aurl:"aflowlib.duke.edu:AFLOWDATA/ICSD_WEB/BCC/Li1_ICSD_44367",source:"AFLOW LIB1",mass:6.94,rc:1.55,v2:.32,v4:.12,hopping:-1.35},
 Na:{name:"Sodio",atomicNumber:11,valence:1,configuration:"[Ne] 3s¹",a:4.114,density:1.0957,auid:"aflow:c52f53a9f8277dbc",aurl:"aflowlib.duke.edu:AFLOWDATA/ICSD_WEB/BCC/Na1_ICSD_644903",source:"AFLOW LIB1",mass:22.9898,rc:1.85,v2:.24,v4:.09,hopping:-.92}
};
function buildBccBandPath(a,nkpts=20){
 const seq=[["Γ","H"],["H","N"],["N","Γ"],["Γ","P"],["P","H"],["P","N"]];
 const count=Math.max(6,Math.min(80,Number(nkpts)||20)),scale=2*Math.PI/a,gap=.16*scale,points=[],ticks=[],separators=[];
 let distance=0,last="";
 const add=(label,x)=>{if(!ticks.length||ticks[ticks.length-1].label!==label||Math.abs(ticks[ticks.length-1].x-x)>1e-8)ticks.push({label,x})};
 seq.forEach(([start,end])=>{
  if(last&&start!==last){distance+=gap;points.push({x:null,k:null});separators.push(distance-gap/2);}
  add(start,distance);const p=BCC_KPOINTS[start],q=BCC_KPOINTS[end],delta=q.map((v,i)=>v-p[i]),length=Math.hypot(...delta)*scale;
  for(let n=0;n<count;n++){const t=n/(count-1);points.push({x:distance+t*length,k:p.map((v,i)=>(v+delta[i]*t)*scale)});}
  distance+=length;add(end,distance);last=end;
 });
 return {points,ticks,separators,range:[0,distance]};
}
function buildBccReciprocalBasis(maxNorm2=4){
 const out=[];for(let h=-2;h<=2;h++)for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++)
  if((h+k+l)%2===0&&h*h+k*k+l*l<=maxNorm2)out.push([h,k,l]);
 return out.sort((u,v)=>u.reduce((s,x)=>s+x*x,0)-v.reduce((s,x)=>s+x*x,0));
}
function bccPlaneWaveHamiltonian(k,a,basis,v2,v4,rc=null){
 const h=Array.from({length:basis.length},()=>Array(basis.length).fill(0)),volume=a**3/2;
 for(let i=0;i<basis.length;i++)for(let j=0;j<basis.length;j++){
  const d=basis[i].map((v,n)=>v-basis[j][n]),g2=d.reduce((s,v)=>s+v*v,0);
  const q=d.map(v=>v*2*Math.PI/a),q2=q.reduce((s,v)=>s+v*v,0);
  const wave=k.map((v,n)=>v+basis[i][n]*2*Math.PI/a);
  if(i===j)h[i][j]=3.80998212*wave.reduce((s,v)=>s+v*v,0);
  else if(rc!==null&&q2>0)h[i][j]=-4*Math.PI*14.399645478/(volume*q2)*Math.cos(Math.sqrt(q2)*rc*0.529177210903);
  else h[i][j]=g2===2?v2:g2===4?v4:0;
 }
 return h;
}
function drawBccViews(a,symbol){
 const h=a/2,corners=[];for(const x of [-h,h])for(const y of [-h,h])for(const z of [-h,h])corners.push([x,y,z]);
 const edges=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(corners[i].filter((v,k)=>v!==corners[j][k]).length===1)edges.push([i,j]);
 const x=[],y=[],z=[];for(const [i,j] of edges){x.push(corners[i][0],corners[j][0],null);y.push(corners[i][1],corners[j][1],null);z.push(corners[i][2],corners[j][2],null);}
 Plotly.newPlot("alCell3d",[{type:"scatter3d",mode:"lines",x,y,z,line:{color:"#b7ef55",width:5},hoverinfo:"skip",name:"Cella cubica convenzionale"},{type:"scatter3d",mode:"markers",x:corners.map(p=>p[0]).concat([0]),y:corners.map(p=>p[1]).concat([0]),z:corners.map(p=>p[2]).concat([0]),marker:{size:8,color:"#79b9ff",line:{color:"#eaf2f8",width:1}},name:symbol+" · 2 atomi"}],{margin:{l:0,r:0,t:0,b:0},paper_bgcolor:"#111821",scene:{aspectmode:"cube",xaxis:{title:"x (Å)"},yaxis:{title:"y (Å)"},zaxis:{title:"z (Å)"}}},{responsive:true,displaylogo:false});
 const verts=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 for(const x0 of [-.5,.5])for(const y0 of [-.5,.5])for(const z0 of [-.5,.5])verts.push([x0,y0,z0]);
 Plotly.newPlot("alBz3d",[{type:"mesh3d",x:verts.map(v=>v[0]),y:verts.map(v=>v[1]),z:verts.map(v=>v[2]),alphahull:0,opacity:.64,color:"#7cae56",flatshading:true,name:"1BZ · dodecaedro rombico"},{type:"scatter3d",mode:"markers+text",x:[0],y:[0],z:[0],text:["Γ"],textposition:"top center",marker:{size:4,color:"#fff"},name:"Γ"}],{margin:{l:0,r:0,t:0,b:0},paper_bgcolor:"#111821",scene:{aspectmode:"cube",xaxis:{title:"kx (2π/a)"},yaxis:{title:"ky (2π/a)"},zaxis:{title:"kz (2π/a)"}}},{responsive:true,displaylogo:false});
}
function renderBccModels(m){
 const a=m.a,route=buildBccBandPath(a,20),basis=buildBccReciprocalBasis(4);
 const controls={mass:Math.max(.1,Number($("alkaliMass")?.value)||1),v2:Number($("alkaliV2")?.value)||m.v2,v4:Number($("alkaliV4")?.value)||m.v4,hop:Number($("alkaliHop")?.value)||m.hopping,rc:(Number($("alkaliRc")?.value)||m.rc)};
 const models=[[],[],[],[]],ef=[];
 for(const point of route.points){
  if(!point.k){models.forEach(x=>x.push(null));ef.push(null);continue;}
  const k=point.k;
  const g=basis.map(v=>k.map((x,i)=>x+v[i]*2*Math.PI/a));
  const el=g.map(q=>3.80998212/controls.mass*q.reduce((s,v)=>s+v*v,0)).sort((x,y)=>x-y);
  const nfe=symmetricEigenvalues(bccPlaneWaveHamiltonian(k,a,basis,controls.v2,controls.v4));
  const pp=symmetricEigenvalues(bccPlaneWaveHamiltonian(k,a,basis,0,0,controls.rc));
  const tb=[8*controls.hop*Math.cos(k[0]*a/2)*Math.cos(k[1]*a/2)*Math.cos(k[2]*a/2)];
  [el,nfe,tb,pp].forEach((bandSet,mi)=>models[mi].push(bandSet.map(e=>[point.x,e])));
  ef.push(tb[0]);
 }
 const refs=models.map((points,i)=>{
  const bands=points.filter(Boolean).map(x=>x[0][1]);
  return (Math.max(...bands)+Math.min(...bands))/2;
 });
 const ids=["emptyLatticeChart","nearlyFreeChart","tightBindingChart","pseudoPotentialChart"],colors=["#76d8d1","#b7ef55","#f0a36d","#c49bff"];
 ids.forEach((id,mi)=>{
  const count=Math.max(...models[mi].filter(Boolean).map(x=>x.length));
  const curves=Array.from({length:count},(_,bi)=>{const pts=models[mi].map(x=>x?.[bi]||[null,null]);return{x:pts.map(p=>p[0]),y:pts.map(p=>p[1]===null?null:p[1]-refs[mi])};});
  renderModelChart(id,curves,route,colors[mi]);
 });
}
async function openAlkaliPage(symbol){
 const m=ALKALI_MATERIALS[symbol];if(!m)return;
 currentBandMaterial=symbol;aluminumLatticeConstant=m.a;currentAlKPath=["\\Gamma-H","H-N","N-\\Gamma","\\Gamma-P","P-H","P-N"];currentAlKPointsPerSegment=20;
 $("materialSymbol").textContent=symbol;$("materialName").textContent=m.name;$("materialAtomicNumber").textContent=m.atomicNumber;$("materialStamp").textContent=symbol;
 $("materialValence").textContent=m.valence+" elettrone di valenza · "+m.configuration;$("materialValence").classList.remove("hidden");
 switchView("material");$("aluminumVisuals").classList.remove("hidden");clearLatticeCaption();clearBePseudoCaption();
 document.querySelector("#aluminumVisuals article:first-child h2").textContent=m.name+" · struttura BCC";
 document.querySelector("#aluminumVisuals article:nth-child(2) p").textContent="Reticolo reciproco FCC · prima zona di Brillouin a dodecaedro rombico.";
 document.querySelector("#aluminumVisuals .lattice-parameter>span").textContent="GEOMETRIA RILASSATA · CELLA CUBICA CONVENZIONALE";
 document.querySelector("#aluminumVisuals .lattice-grid").innerHTML=["a","b","c"].map(k=>"<span><i>"+k+"</i><b>"+m.a.toFixed(3).replace(".",",")+" Å</b></span>").join("")+["α","β","γ"].map(k=>"<span><i>"+k+"</i><b>90°</b></span>").join("");
 document.querySelector(".al-summary>.eyebrow").textContent=m.source+" · "+m.name.toUpperCase()+" PURO";
 $("alParameters").innerHTML='<div class="property"><span>STRUTTURA CRISTALLINA</span><b>BCC · cubica a corpo centrato</b></div><div class="property"><span>GRUPPO SPAZIALE</span><b>Im-3m (229)</b></div><div class="property"><span>DENSITÀ</span><b>'+m.density.toFixed(3).replace(".",",")+' g/cm³</b></div><div class="property"><span>PARAMETRO RETICOLARE CUBICO a</span><b>'+m.a.toFixed(4).replace(".",",")+' Å</b></div>';
 document.querySelector(".band-workspace>.eyebrow").textContent="BAND STRUCTURE · "+symbol+" PURO";
 $("dftRecordSummary").innerHTML="Bande DFT calcolate da AFLOWLIB per il record unary "+symbol+", come confronto teorico con i modelli studiati a lezione. <span class='kpath-label'>Percorso AFLOW:</span> Γ → H → N → Γ → P → H | P → N.";
 document.querySelectorAll(".band-model-card").forEach((card,i)=>{let controls=card.querySelector(".model-controls");if(!controls){controls=document.createElement("div");controls.className="model-controls";const chart=["emptyLatticeChart","nearlyFreeChart","tightBindingChart","pseudoPotentialChart"][i];$(chart).before(controls);}controls.style.display="";});
 const cards=document.querySelectorAll(".band-model-card");
 cards[1].querySelectorAll(".model-intro")[1]?.remove();
 cards[0].querySelector(".model-caption").textContent="Reticolo vuoto: bande cinetiche ripiegate nella zona di Brillouin FCC reciproca; la massa efficace è regolabile.";
 cards[0].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRO EL</div><p>Massa efficace in unità di mₑ.</p></div></div><div class="model-inputs"><label>Massa efficace m*/mₑ<input id="alkaliMass" type="number" step="0.05" value="1"></label></div>';
 cards[1].querySelector(".band-model-heading .model-intro").textContent="Onde piane accoppiate dai primi gusci del potenziale periodico BCC. V₂ e V₄ sono coefficienti regolabili in eV.";
 cards[1].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRI NFE · V IN eV</div><p>Accoppiamenti dei primi due gusci reciproci BCC.</p></div></div><div class="model-inputs"><label>V₂ (eV)<input id="alkaliV2" type="number" step="0.01" value="'+m.v2+'"></label><label>V₄ (eV)<input id="alkaliV4" type="number" step="0.01" value="'+m.v4+'"></label></div>';
 cards[2].querySelector("h3").textContent="Tight Binding · s a primi vicini";
 cards[2].querySelector(".model-intro").textContent="Modello monoorbitale s per il reticolo BCC; la dispersione deriva dagli otto primi vicini.";cards[2].querySelectorAll("p")[1].innerHTML="E(k) = εₛ + 8t cos(k<sub>x</sub>a/2) cos(k<sub>y</sub>a/2) cos(k<sub>z</sub>a/2)";
 cards[2].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRO TIGHT BINDING</div><p>Integrale di hopping tra primi vicini.</p></div></div><div class="model-inputs"><label>Hopping t (eV)<input id="alkaliHop" type="number" step="0.05" value="'+m.hopping+'"></label></div>';
 cards[2].querySelector(".model-caption").textContent="Modello monoorbitale s BCC a primi vicini. Descrive la banda di valenza in modo essenziale; gli effetti p e le correzioni a lungo raggio sono trascurati.";
 cards[3].querySelector(".model-intro").textContent="Pseudopotenziale locale a core vuoto di Ashcroft con valenza Z = 1. Il raggio del core determina i coefficienti di Fourier.";
 cards[3].querySelector(".model-controls").innerHTML='<div class="model-controls-heading"><div><div class="eyebrow">PARAMETRO DEL PSEUDOPOTENZIALE</div><p>Core vuoto di Ashcroft; Z = 1.</p></div></div><div class="model-inputs"><label>Raggio core rᶜ (a₀)<input id="alkaliRc" type="number" step="0.05" value="'+m.rc+'"></label></div>';
 cards[0].querySelector("h3").textContent="Reticolo vuoto · BCC";
 cards[1].querySelector("h3").textContent="Elettrone quasi libero · BCC";
 cards[3].querySelector("h3").textContent="Pseudopotenziale · "+symbol;
 drawBccViews(m.a,symbol);renderBccModels(m);
 ["alkaliMass","alkaliV2","alkaliV4","alkaliHop","alkaliRc"].forEach(id=>$(id).addEventListener("input",()=>renderBccModels(m)));
 $("dftBandChart").innerHTML='<div class="empty-state"><span class="loader"></span> Caricamento dei dati di banda AFLOWLIB…</div>';
 try{
  const raw=await fetch("/data/"+symbol.toLowerCase()+"-aflow-bands.json").then(response=>{if(!response.ok)throw new Error("Archivio DFT AFLOW non disponibile.");return response.json();});
  const route=buildBccBandPath(m.a,20),points=route.points.filter(point=>point.k);
  if(raw.bands.length!==points.length)throw new Error("Il numero di punti DFT non coincide con il percorso AFLOW.");
  const bands=Array.from({length:raw.n_bands},(_,band)=>raw.bands.map((row,index)=>[points[index].x,row[band]-raw.fermi_eV]));
  const data={bands,xticks:route.ticks.map(tick=>tick.x),xlabels:route.ticks.map(tick=>tick.label),xrange:route.range};
  if(!plotBands(data,"dftBandChart"))throw new Error("Dati di banda AFLOW non leggibili.");
 }catch(error){$("dftBandChart").innerHTML='<div class="empty-state">Bande AFLOW non disponibili: '+escapeHtml(error.message)+' · i quattro modelli calcolati restano disponibili.</div>';}

}

async function selectElement(symbol,pure=false){if(["Si","Al","Li","Na","Be","C","Cl"].includes(symbol)&&!pure){currentBandMaterial=symbol;currentElement=ELEMENTS.find(e=>e[0]===symbol);document.querySelectorAll(".element").forEach(c=>c.classList.toggle("selected",c.dataset.symbol===symbol));const names={Si:"Silicio",Al:"Alluminio",Li:"Litio",Na:"Sodio",Be:"Berillio",C:"Carbonio",Cl:"Cloro"};document.querySelector("#compoundPicker .picker-heading h3").textContent=names[symbol]+" ("+symbol+")";$("pureAlOption").innerHTML="<strong>"+symbol+"</strong><span>"+names[symbol]+" puro · dati AFLOW</span>";$("pureAlOption").hidden=["C","Cl"].includes(symbol);$("pureAlOption").style.display=["C","Cl"].includes(symbol)?"none":"";const compoundOptions=$("compoundPicker").querySelectorAll(".compound-option");const diamondOption=compoundOptions[1];diamondOption.hidden=!["Al","C","Na","Cl"].includes(symbol);diamondOption.style.display=["Al","C","Na","Cl"].includes(symbol)?"":"none";diamondOption.disabled=!["Al","C","Na","Cl"].includes(symbol);diamondOption.innerHTML=symbol==="C"?"<strong>Diamante</strong><span>Carbonio · struttura cubica Fd-3m</span>":"<strong>NaCl</strong><span>Cloruro di sodio · struttura rock salt</span>";if(!diamondOption.dataset.diamondListener){diamondOption.addEventListener("click",()=>{if(["Al","Na","Cl"].includes(currentElement?.[0]))openNaClPage();else if(currentElement?.[0]==="C")openDiamondPage();});diamondOption.dataset.diamondListener="true";}$("compoundPicker").classList.remove("hidden");$("compoundPicker").scrollIntoView({behavior:"smooth",block:"nearest"});return;}$('compoundPicker').classList.add('hidden');const e=ELEMENTS.concat(LANTHANIDES,ACTINIDES).find(x=>x[0]===symbol);if(!e)return;currentElement=e;document.querySelectorAll('.element').forEach(c=>c.classList.toggle('selected',c.dataset.symbol===symbol));$('materialSymbol').textContent=e[0];$('materialName').textContent=e[1];$('materialAtomicNumber').textContent=e[2];$('materialStamp').textContent=e[0];$('structureList').innerHTML='<div class="empty-state"><span class="loader"></span> Ricerca strutture in AFLOW LIB1…</div>';$('structureCount').textContent='…';$('detailPlaceholder').classList.remove('hidden');$('detailContent').classList.add('hidden');switchView('material');try{const result=await api({action:'materials',element:symbol});currentMaterials=result.rows||[];$('structureCount').textContent=currentMaterials.length;$('structureList').innerHTML='';if(!currentMaterials.length){$('structureList').innerHTML='<div class="empty-state">Nessuna struttura unary trovata in LIB1 per questo elemento.</div>';return;}currentMaterials.forEach((m,i)=>{const b=document.createElement('button');b.className='structure-item';const formula=m.compound||symbol;const proto=m.aflow_prototype_label_relax||m.prototype||m.Pearson_symbol_relax||m.Bravais_lattice_relax||'Structure';b.innerHTML=`<strong>${escapeHtml(formula)}</strong><small>${escapeHtml(proto)} · ${m.spacegroup_relax?`SG ${m.spacegroup_relax}`:'space group n/d'}</small>`;b.addEventListener('click',()=>loadMaterial(m,b));$('structureList').appendChild(b)});if(currentMaterials.length===1)$('structureList').firstChild.click();}catch(err){$('structureList').innerHTML=`<div class="empty-state">Errore durante la richiesta AFLOW.<br>${escapeHtml(err.message)}</div>`;$('structureCount').textContent='0';}}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function setMetric(id,value){$(id).textContent=(value===undefined||value===null||value===''||value==='null')?'—':value}
async function loadMaterial(m,button){currentMaterial=m;document.querySelectorAll('.structure-item').forEach(x=>x.classList.toggle('active',x===button));$('detailPlaceholder').classList.add('hidden');$('detailContent').classList.remove('hidden');$('selectedFormula').textContent=m.compound||currentElement[0];$('selectedPrototype').textContent=m.aflow_prototype_label_relax||m.prototype||m.Pearson_symbol_relax||'AFLOW LIB1 structure';setMetric('metricGap',m.Egap!==undefined?`${m.Egap} eV`:'—');setMetric('metricGapType',m.Egap_type);setMetric('metricSpaceGroup',m.spacegroup_relax);setMetric('metricAtoms',m.natoms);$('aflowRecordLink').href=m.auid?`https://aflow.org/material/?id=${encodeURIComponent(m.auid)}`:'#';$('rawRecord').textContent=JSON.stringify(m,null,2);renderCrystalProperties(m);renderBandPlaceholder();$('bandsFileNote').textContent='';try{const detail=await api({action:'detail',aurl:m.aurl});if(detail.record){$('rawRecord').textContent=JSON.stringify(detail.record,null,2);renderCrystalProperties({...m,...detail.record});}if(detail.bandData){const ok=plotBands(detail.bandData);if(!ok)renderBandPlaceholder('Il file data.bands.json è presente ma il suo schema non è ancora riconosciuto dal visualizzatore.');}else{$('bandsFileNote').textContent=detail.bandError||'AFLOW non espone un file data.bands.json per questo record.';}}catch(e){$('bandsFileNote').textContent='Dettagli aggiuntivi non caricati: '+e.message;}}
function renderCrystalProperties(m){const props=[['CHEMICAL FORMULA',m.compound],['CRYSTAL SYSTEM',m.crystal_system||m.lattice_system_relax],['BRAVAIS LATTICE',m.Bravais_lattice_relax],['PEARSON SYMBOL',m.Pearson_symbol_relax],['SPACE GROUP',m.spacegroup_relax],['NUMBER OF ATOMS',m.natoms],['CELL VOLUME (Å³)',m.volume_cell],['DENSITY',m.density],['BAND GAP TYPE',m.Egap_type],['DFT CODE',m.dft_type],['BAND K-PATH',m.kpoints_bands_path],['AFLOW UID',m.auid]];$('crystalProperties').innerHTML=props.map(([k,v])=>`<div class="property"><span>${k}</span><b>${escapeHtml(v??'—')}</b></div>`).join('')}
function renderBandPlaceholder(message){$('bandsChart').innerHTML=`<div class="chart-empty"><span>↗</span><b>Band structure non disponibile in anteprima</b><small>${escapeHtml(message||'Il visualizzatore mostrerà esclusivamente dati di banda effettivamente recuperati da AFLOW. Nessuna curva viene simulata o inventata.')}</small></div>`}
function plotBands(data,target='bandsChart'){let points=data;if(data&&data.bands)points=data.bands;if(data&&data.band_structure)points=data.band_structure;if(!Array.isArray(points)||!points.length)return false;const chart=document.getElementById(target);if(chart)chart.replaceChildren();let traces=[];if(Array.isArray(points[0])&&Array.isArray(points[0][0])){points.forEach((band,i)=>{const x=band.map(p=>p[0]),y=band.map(p=>p[1]);traces.push({x,y,mode:'lines',type:'scatter',line:{width:1.5,color:'#6d963c'},name:`Band ${i+1}`,showlegend:false})})}else if(Array.isArray(points[0])&&points[0].length>=2){traces=[{x:points.map(p=>p[0]),y:points.map(p=>p[1]),mode:'markers+lines',type:'scatter',line:{color:'#719a43'},marker:{size:3},showlegend:false}]}else return false;Plotly.newPlot(target,traces,{margin:{l:55,r:20,t:20,b:45},paper_bgcolor:'#0e151d',plot_bgcolor:'#0e151d',font:{family:'DM Mono, monospace',size:10,color:'#a2afbb'},xaxis:{title:'k-path',gridcolor:'#293744',zeroline:false,tickmode:Array.isArray(data.xticks)?'array':'auto',tickvals:data.xticks,ticktext:data.xlabels,range:data.xrange},yaxis:{title:'Energy − E_F (eV)',range:[-10,10],dtick:5,gridcolor:'#293744',zeroline:true,zerolinecolor:'#718b55'},shapes:[{type:'line',xref:'paper',x0:0,x1:1,yref:'y',y0:0,y1:0,line:{color:'#ff5d63',width:1.6}}],showlegend:false},{responsive:true,displaylogo:false});return true}
function plotBandImage(source,target){
 const chart=document.getElementById(target);if(!chart)return;chart.replaceChildren();
 const img=new Image();
 img.onload=()=>{
  const cropWidth=Math.round(img.naturalWidth*0.72);
  const canvas=document.createElement("canvas");canvas.width=cropWidth;canvas.height=img.naturalHeight;
  const context=canvas.getContext("2d");context.drawImage(img,0,0,cropWidth,img.naturalHeight,0,0,cropWidth,img.naturalHeight);
  let bandOnly;try{bandOnly=canvas.toDataURL("image/png");}catch(_){bandOnly=source;}
  Plotly.newPlot(chart,[],{margin:{l:0,r:0,t:0,b:0},paper_bgcolor:"#0e151d",plot_bgcolor:"#0e151d",xaxis:{range:[0,1],visible:false,fixedrange:false},yaxis:{range:[0,1],visible:false,fixedrange:false},images:[{source:bandOnly,xref:"paper",yref:"paper",x:0,y:1,sizex:1,sizey:1,sizing:"stretch",layer:"below"}]},{responsive:true,displaylogo:false,scrollZoom:true,modeBarButtonsToRemove:["select2d","lasso2d"]});
 };
 img.onerror=()=>{chart.innerHTML='<div class="empty-state">Immagine delle bande AFLOW non disponibile.</div>';};
 img.src=source;
}const backButton=$('backButton');if(backButton)backButton.addEventListener('click',()=>switchView('home'));
$('closeCompoundPicker').addEventListener('click',()=>{ $('compoundPicker').classList.add('hidden');document.querySelectorAll('.element').forEach(c=>c.classList.remove('selected'));});
function aluminumConventionalLattice(record){
 const conventional=record&&record.aflow_prototype_params_values_relax;
 if(Array.isArray(conventional)&&Number.isFinite(Number(conventional[0])))return Number(conventional[0]);
 const geometry=record&&(record.geometry||record.lattice_parameters);
 if(Array.isArray(geometry)&&geometry.length>=6&&Math.abs(Number(geometry[3])-60)<1){
  const primitive=geometry.slice(0,3).map(Number);
  if(primitive.every(Number.isFinite))return primitive.reduce((sum,value)=>sum+value,0)/3*Math.SQRT2;
 }
 return aluminumLatticeConstant;
}
function aluminumConventionalLattice(record){
 const conventional=record&&record.aflow_prototype_params_values_relax;
 if(Array.isArray(conventional)&&Number.isFinite(Number(conventional[0])))return Number(conventional[0]);
 const geometry=record&&(record.geometry||record.lattice_parameters);
 if(Array.isArray(geometry)&&geometry.length>=6&&Math.abs(Number(geometry[3])-60)<1){
  const primitive=geometry.slice(0,3).map(Number);
  if(primitive.every(Number.isFinite))return primitive.reduce((sum,value)=>sum+value,0)/3*Math.SQRT2;
 }
 return aluminumLatticeConstant;
}
function renderAluminumParameters(record,a){
 const density=record&&record.density!==undefined&&record.density!==null?Number(record.density):NaN;
 const densityText=Number.isFinite(density)?density.toFixed(2).replace(".",",")+" g/cm\u00B3":"2,72 g/cm\u00B3";
 const spaceGroup=record&&record.spacegroup_relax?record.spacegroup_relax:225;
 $("alParameters").innerHTML=[
  ["STRUTTURA CRISTALLINA","FCC \u00B7 cubica"],
  ["GRUPPO SPAZIALE","Fm-3m ("+spaceGroup+")"],
  ["DENSIT\u00C0",densityText],
  ["PARAMETRO RETICOLARE CUBICO a",a.toFixed(3).replace(".",",")+" \u00C5"],
  ["MASSA EFFICACE m*/mₑ","1,00"]
 ].map(([label,value])=>'<div class="property"><span>'+label+'</span><b>'+escapeHtml(value)+'</b></div>').join("");
}

function clearLatticeCaption(){
 document.querySelectorAll("#aluminumVisuals .lattice-parameter small.model-intro").forEach(node=>node.remove());
}
function clearBePseudoCaption(){const chart=$("pseudoPotentialChart");const caption=chart?.parentElement.querySelector(".model-caption");if(caption)caption.remove();}
function renderAluminumCell(a){
 clearLatticeCaption();
 const visual=$("aluminumVisuals");
 visual.querySelector("article:first-child h2").textContent="Alluminio · struttura FCC";
 visual.querySelector("article:nth-child(2) p").textContent="Reticolo reciproco BCC · prima zona di Brillouin a ottaedro troncato.";
 visual.querySelector(".lattice-parameter>span").textContent="GEOMETRIA RILASSATA · CELLA CUBICA CONVENZIONALE";
 visual.querySelector(".lattice-grid").innerHTML=["a","b","c"].map(k=>"<span><i>"+k+"</i><b>"+a.toFixed(3).replace(".",",")+" Å</b></span>").join("")+["α","β","γ"].map(k=>"<span><i>"+k+"</i><b>90°</b></span>").join("");
}

$("pureAlOption").addEventListener("click",async()=>{
 $("compoundPicker").classList.add("hidden");
 const selectedSymbol=$("pureAlOption").querySelector("strong")?.textContent.trim()||currentElement?.[0];
 if(selectedSymbol==="Si"){openSiliconPage();return;}
 if(selectedSymbol==="C"){selectElement("C",true);return;}
 if(selectedSymbol==="Be"){openBerylliumPage();return;}
 if(selectedSymbol==="Li"||selectedSymbol==="Na"){openAlkaliPage(selectedSymbol);return;}
 const pageVersion=++materialPageVersion;
 const aluminum=ELEMENTS.find(element=>element[0]==="Al");
 if(aluminum){currentElement=aluminum;$("materialSymbol").textContent="Al";$("materialName").textContent="Alluminio";$("materialAtomicNumber").textContent="13";$("materialStamp").textContent="Al";}
 currentBandMaterial="Al";document.querySelector(".si-model-controls")?.remove();restoreAlModelPresentation();
 $("materialSymbol").textContent="Al";$("materialName").textContent="Alluminio";$("materialAtomicNumber").textContent="13";$("materialStamp").textContent="Al";
 $("materialValence").textContent="3 elettroni di valenza · [Ne] 3s² 3p¹";$("materialValence").classList.remove("hidden");
 document.querySelector(".al-summary>.eyebrow").textContent="AFLOW LIB1 · ALLUMINIO PURO";
 document.querySelector(".band-workspace>.eyebrow").textContent="BAND STRUCTURE · Al PURO";
 switchView("material");
 $("aluminumVisuals").classList.remove("hidden");
 aluminumLatticeConstant=4.039048;renderAluminumCell(aluminumLatticeConstant);
 renderAluminumParameters(null,aluminumLatticeConstant);
 document.querySelector("#dftRecordSummary").textContent="Bande DFT AFLOWLIB per l’alluminio puro: caricamento del percorso ad alta simmetria…";
 document.querySelector("#emptyLatticeChart").parentElement.querySelector(".model-caption").textContent="Elettroni liberi ripiegati nella zona di Brillouin BCC reciproca dell’alluminio."; 
 drawAluminumViews(aluminumLatticeConstant,"Al");
 $("dftBandChart").innerHTML='<div class="empty-state">Caricamento delle bande DFT AFLOW\u2026</div>';
 renderBandModels(DEFAULT_FCC_KPATH,aluminumLatticeConstant,20);
 try{
  const data=await api({action:"materials",element:"Al"});
  if(pageVersion!==materialPageVersion)return;
  const material=(data.rows||[]).find(x=>x.auid==="aflow:4a3a2db4b3bc141c")||(data.rows||[])[0];
  if(!material)throw new Error("Record AFLOW per l'alluminio non trovato.");
  aluminumLatticeConstant=aluminumConventionalLattice(material);
  renderAluminumCell(aluminumLatticeConstant);
  renderAluminumParameters(material,aluminumLatticeConstant);
  drawAluminumViews(aluminumLatticeConstant);
  loadAluminumBandData(aluminumLatticeConstant);
 }catch(error){
  $("dftBandChart").innerHTML='<div class="empty-state">Errore nel caricamento del record AFLOW: '+escapeHtml(error.message)+'</div>';
  renderBandModels(DEFAULT_FCC_KPATH,aluminumLatticeConstant,20);
 }
});
$('compoundSearch').addEventListener('input',()=>{const q=$('compoundSearch').value.toLowerCase();document.querySelectorAll('#compoundPicker .compound-option').forEach((b,i)=>{const hideForNonAl=i===1&&currentElement&&currentElement[0]!=='Al';b.hidden=hideForNonAl||!b.textContent.toLowerCase().includes(q);b.style.display=hideForNonAl?'none':'';});});
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b===btn));['bands','structure','record'].forEach(t=>$(`${t}Tab`).classList.toggle('hidden',btn.dataset.tab!==t));}));
async function loadAluminumBandData(a=aluminumLatticeConstant){
 const pageVersion=materialPageVersion;
 const chart=$("dftBandChart");
 chart.innerHTML='<div class="empty-state">Caricamento delle bande DFT AFLOW\u2026</div>';
 try{
  const result=await api({action:"detail",aurl:"aflowlib.duke.edu:AFLOWDATA/ICSD_WEB/FCC/Al1_ICSD_606004"});
  if(pageVersion!==materialPageVersion)return;
  const record=result.record||{};
  aluminumLatticeConstant=aluminumConventionalLattice(record);
  a=aluminumLatticeConstant;
  renderAluminumCell(a);
  renderAluminumParameters(record,a);
  drawAluminumViews(a,"Al");
  currentAlKPath=Array.isArray(record.kpoints_bands_path)?record.kpoints_bands_path:DEFAULT_FCC_KPATH;
  currentAlKPointsPerSegment=Number(record.kpoints_bands_nkpts)||20;
  const segments=parseFccKPath(currentAlKPath);
  const pathText=segments.map(pair=>pair[0]+" \u2192 "+pair[1]).join(" &nbsp;|&nbsp; ");
  $("dftRecordSummary").innerHTML='Bande DFT calcolate da AFLOWLIB, usate come confronto teorico con i metodi studiati a lezione. <span class="kpath-label">Percorso dei punti ad alta simmetria:</span> <strong>'+pathText+'</strong>.';
  renderBandModels(currentAlKPath,a,currentAlKPointsPerSegment);
  if(result.bandData&&plotBands(result.bandData,"dftBandChart")){chart.dataset.loaded="true";}
  else {
   const aflowBands=await fetch('/data/al-aflow-bands.json').then(response=>{if(!response.ok)throw new Error('Dati AFLOW non disponibili');return response.json();});
   if(pageVersion!==materialPageVersion)return;
   const sharedRoute=buildFccBandPath(currentAlKPath,aluminumLatticeConstant,currentAlKPointsPerSegment);
   const sharedX=sharedRoute.points.filter(point=>point.k).map(point=>point.x);
   aflowBands.bands=aflowBands.bands.map(band=>band.slice(0,sharedX.length).map((point,index)=>[sharedX[index],point[1]]));
   aflowBands.xticks=sharedRoute.ticks.map(tick=>tick.x);
   aflowBands.xlabels=sharedRoute.ticks.map(tick=>tick.label);
   aflowBands.xrange=sharedRoute.range;
   if(plotBands(aflowBands,"dftBandChart")){chart.dataset.loaded="true";}
   else if(result.bandPlotDataUrl||result.bandPlotUrl){plotBandImage(result.bandPlotDataUrl||result.bandPlotUrl,"dftBandChart");}
   else chart.innerHTML='<div class="empty-state">'+escapeHtml(result.bandError||"Grafico DFT non disponibile nel record AFLOW.")+'</div>';
  }
 }catch(error){
  chart.innerHTML='<div class="empty-state">Errore nel recupero delle bande AFLOW: '+escapeHtml(error.message)+'</div>';
  currentAlKPath=DEFAULT_FCC_KPATH;
  renderBandModels(currentAlKPath,a,20);
 }
}
function normalizeKPointLabel(value){
 const label=String(value||"").replace(/\\/g,"").trim();
 return /^gamma$/i.test(label)||label==="\u0393"?"\u0393":label.toUpperCase();
}
const FCC_KPOINTS={
 "\u0393":[0,0,0],
 "X":[0,1,0],
 "W":[0.5,1,0],
 "K":[0.75,0.75,0],
 "L":[0.5,0.5,0.5],
 "U":[0.625,1,0.25]
};
function parseFccKPath(rawPath){
 const raw=Array.isArray(rawPath)?rawPath:(typeof rawPath==="string"?rawPath.split(/[;,|]/):[]);
 const parsed=raw.map(segment=>{
  const parts=String(segment).replace(/\\/g,"").trim().split(/\s*-\s*/);
  return parts.length===2?[normalizeKPointLabel(parts[0]),normalizeKPointLabel(parts[1])]:null;
 }).filter(pair=>pair&&FCC_KPOINTS[pair[0]]&&FCC_KPOINTS[pair[1]]);
 const lastK=parsed.findLastIndex(pair=>pair[1]==="K");
 const truncated=lastK>=0?parsed.slice(0,lastK+1):parsed;
 return truncated.length?truncated:DEFAULT_FCC_KPATH.map(segment=>{
  const parts=segment.replace(/\\/g,"").split("-");
  return [normalizeKPointLabel(parts[0]),normalizeKPointLabel(parts[1])];
 });
}
function buildFccBandPath(rawPath,a,nkpts){
 const segments=parseFccKPath(rawPath);
 const count=Math.max(6,Math.min(80,Math.round(Number(nkpts)||20)));
 const scale=2*Math.PI/a;
 const gap=0.16*scale;
 const points=[],ticks=[],separators=[];
 let distance=0,lastEnd=null;
 const addTick=(label,x)=>{
  const prior=ticks[ticks.length-1];
  if(!prior||prior.label!==label||Math.abs(prior.x-x)>1e-8)ticks.push({label,x});
 };
 segments.forEach(([start,end])=>{
  const discontinuity=lastEnd!==null&&start!==lastEnd;
  if(discontinuity){
   distance+=gap;
   points.push({x:null,k:null});
   separators.push(distance-gap/2);
  }
  addTick(start,distance);
  const first=FCC_KPOINTS[start],last=FCC_KPOINTS[end];
  const delta=last.map((value,index)=>value-first[index]);
  const length=Math.hypot(...delta)*scale;
  for(let i=0;i<count;i++){
   const t=i/(count-1);
   points.push({x:distance+length*t,k:first.map((value,index)=>(value+delta[index]*t)*scale)});
  }
  distance+=length;
  addTick(end,distance);
  lastEnd=end;
 });
 return {points,ticks,separators,range:[0,distance],segments};
}
function buildFccReciprocalBasis(maxNorm2=8){
 const basis=[];
 for(let h=-2;h<=2;h++)for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++){
  const parity=[Math.abs(h)%2,Math.abs(k)%2,Math.abs(l)%2];
  const fccReciprocal=parity.every(value=>value===0)||parity.every(value=>value===1);
  if(fccReciprocal&&h*h+k*k+l*l<=maxNorm2)basis.push([h,k,l]);
 }
 return basis.sort((a,b)=>(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])-(b[0]*b[0]+b[1]*b[1]+b[2]*b[2]));
}
const FCC_G_BASIS=buildFccReciprocalBasis();
function fccFourierComponent(delta,v111,v200){
 const shell=delta.map(Math.abs).sort((a,b)=>a-b);
 if(shell[0]===1&&shell[1]===1&&shell[2]===1)return v111;
 if(shell[0]===0&&shell[1]===0&&shell[2]===2)return v200;
 return 0;
}
function symmetricEigenvalues(matrix){
 const a=matrix.map(row=>row.slice()),n=a.length;
 for(let sweep=0;sweep<40;sweep++){
  let largest=0;
  for(let p=0;p<n-1;p++)for(let q=p+1;q<n;q++){
   const apq=a[p][q],magnitude=Math.abs(apq);
   if(magnitude<1e-10)continue;
   largest=Math.max(largest,magnitude);
   const tau=(a[q][q]-a[p][p])/(2*apq);
   const t=(tau>=0?1:-1)/(Math.abs(tau)+Math.sqrt(1+tau*tau));
   const c=1/Math.sqrt(1+t*t),s=t*c;
   const app=a[p][p],aqq=a[q][q];
   a[p][p]=app-t*apq;
   a[q][q]=aqq+t*apq;
   a[p][q]=0;
   a[q][p]=0;
   for(let r=0;r<n;r++){
    if(r===p||r===q)continue;
    const arp=a[r][p],arq=a[r][q];
    a[r][p]=c*arp-s*arq;
    a[p][r]=a[r][p];
    a[r][q]=s*arp+c*arq;
    a[q][r]=a[r][q];
   }
  }
  if(largest<1e-8)break;
 }
 return a.map((row,index)=>row[index]).sort((a,b)=>a-b);
}
function getModelParameter(id,fallback,min,max){
 const control=$(id);
 const value=Number.parseFloat(control?control.value:NaN);
 return Number.isFinite(value)?Math.min(max,Math.max(min,value)):fallback;
}
function renderModelChart(id,curves,path,color,yTitle="E − E_F (eV)"){
 const chart=$(id);if(chart)chart.replaceChildren();
 const traces=curves.map((curve,index)=>({
  x:curve.x,y:curve.y,type:"scatter",mode:"lines",
  name:"Banda "+(index+1),showlegend:false,
  line:{color:id==="tightBindingChart"?(index<4?"#78d8d0":"#f2a36f"):(index===0?color:(color==="#b7ef55"?"rgba(183,239,85,0.62)":"rgba(118,216,209,0.62)")),width:id==="tightBindingChart"?(index===0||index===4?2.3:1.7):1.6},
  hovertemplate:"k = %{x:.3f} \u00C5\u207B\u00B9<br>E \u2212 E_F = %{y:.3f} eV<extra>Banda "+(index+1)+"</extra>"
 }));
 const shapes=[{type:"line",xref:"paper",x0:0,x1:1,yref:"y",y0:0,y1:0,line:{color:"#ff5d63",width:1.6,dash:"solid"}}]
  .concat(path.separators.map(x=>({type:"line",xref:"x",x0:x,x1:x,yref:"paper",y0:0,y1:1,line:{color:"#3b4853",width:1,dash:"dot"}})));
 Plotly.newPlot(chart||$(id),traces,{
  autosize:true,margin:{l:54,r:14,t:10,b:43},
  paper_bgcolor:"#0e151d",plot_bgcolor:"#0e151d",
  font:{family:"DM Mono, monospace",size:9,color:"#a2afbb"},
  xaxis:{title:"Percorso k (\u00C5\u207B\u00B9)",range:path.range,tickmode:"array",tickvals:path.ticks.map(tick=>tick.x),ticktext:path.ticks.map(tick=>tick.label),gridcolor:"#253340",zeroline:false},
  yaxis:{title:yTitle,range:[-10,10],dtick:5,gridcolor:"#253340",zeroline:false},
  showlegend:false,shapes
 },{responsive:true,displaylogo:false,scrollZoom:true});
}
function fccPrimitiveKMesh(a,n=6){
 const s=2*Math.PI/a,out=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){const u=(i+.5)/n-.5,v=(j+.5)/n-.5,w=(k+.5)/n-.5;out.push([s*(-u+v+w),s*(u-v+w),s*(u+v-w)]);}
 return out;
}
function fermiFromHamiltonian(makeHamiltonian,basisCount,a){
 const states=[];for(const k of fccPrimitiveKMesh(a,8))states.push(...symmetricEigenvalues(makeHamiltonian(k)));
 states.sort((x,y)=>x-y);return states[Math.min(states.length-1,Math.floor((3/(2*basisCount))*states.length))];
}
function fccSpHamiltonian(k,a,p){
 const {es,ep,vss,vsp,vpps,vppp}=p,bonds=[[0,.5,.5],[0,.5,-.5],[.5,0,.5],[.5,0,-.5],[.5,.5,0],[.5,-.5,0]];
 const h=Array.from({length:4},()=>[0,0,0,0]);h[0][0]=es;for(let i=1;i<4;i++)h[i][i]=ep;
 for(const R of bonds){const n=R.map(v=>v*Math.SQRT2),phase=k.reduce((s,v,i)=>s+v*R[i]*a,0),c=Math.cos(phase),sn=Math.sin(phase);h[0][0]+=2*vss*c;
  for(let i=0;i<3;i++){const sp=-2*vsp*n[i]*sn;h[0][i+1]+=sp;h[i+1][0]+=sp;for(let j=0;j<3;j++){const pp=n[i]*n[j]*(vpps-vppp)+(i===j?vppp:0);h[i+1][j+1]+=2*pp*c;}}
 }
 return h;
}
function renderTightBinding(route,a,p){
 const bands=Array.from({length:4},()=>({x:[],y:[]})),mu=fermiFromHamiltonian(k=>fccSpHamiltonian(k,a,p),4,a);
 for(const point of route.points){if(!point.k){for(const b of bands){b.x.push(null);b.y.push(null)}continue}const e=symmetricEigenvalues(fccSpHamiltonian(point.k,a,p));for(let i=0;i<4;i++){bands[i].x.push(point.x);bands[i].y.push(e[i]-mu);}}
 renderModelChart("tightBindingChart",bands,route,"#f0a36d");
}
function pseudoFourier(delta,a,rcBohr){
 if(delta.every(v=>v===0))return 0;
 const g=delta.map(v=>v*2*Math.PI/a),g2=g.reduce((s,v)=>s+v*v,0),rc=rcBohr*0.529177210903,volume=a*a*a/4;
 return -4*Math.PI*3*14.399645478/(volume*g2)*Math.cos(Math.sqrt(g2)*rc);
}
function fccPseudoHamiltonian(k,a,basis,rcBohr){
 const h=Array.from({length:basis.length},()=>Array(basis.length).fill(0));
 for(let i=0;i<basis.length;i++){const g=basis[i].map(v=>v*2*Math.PI/a),q=k.map((v,j)=>v+g[j]);h[i][i]=3.80998212*q.reduce((s,v)=>s+v*v,0);
  for(let j=0;j<i;j++){const d=basis[i].map((v,n)=>v-basis[j][n]),v=pseudoFourier(d,a,rcBohr);h[i][j]=v;h[j][i]=v;}
 }return h;
}
function renderPseudoPotential(route,a,rcBohr){
 const basis=FCC_G_BASIS,curves=Array.from({length:8},()=>({x:[],y:[]})),mu=fermiFromHamiltonian(k=>fccPseudoHamiltonian(k,a,basis,rcBohr),basis.length,a);
 for(const point of route.points){if(!point.k){for(const b of curves){b.x.push(null);b.y.push(null)}continue}const e=symmetricEigenvalues(fccPseudoHamiltonian(point.k,a,basis,rcBohr));for(let i=0;i<curves.length;i++){curves[i].x.push(point.x);curves[i].y.push(e[i]-mu);}}
 renderModelChart("pseudoPotentialChart",curves,route,"#c49bff");
}

function renderBandModels(rawPath,a,nkpts){
 if(typeof Plotly==="undefined")return;
 const massRatio=getModelParameter("modelEffectiveMass",1,0.5,2);
 const v111=getModelParameter("modelV111",0.2435,-2,2);
 const v200=getModelParameter("modelV200",0.7646,-2,2);
 const route=buildFccBandPath(rawPath,a,nkpts);
 const kinetic=3.80998212/massRatio;
 const electronDensity=12/Math.pow(a,3);
 const fermi=kinetic*Math.pow(3*Math.PI*Math.PI*electronDensity,2/3);
 const nfeBandCount=8;
 const emptyLatticeBasis=FCC_G_BASIS.filter(g=>g[0]*g[0]+g[1]*g[1]+g[2]*g[2]<=4);
 const el=Array.from({length:emptyLatticeBasis.length},()=>({x:[],y:[]}));
 const nfe=Array.from({length:nfeBandCount},()=>({x:[],y:[]}));
 for(const point of route.points){
  if(!point.k){
   for(const curve of el){curve.x.push(null);curve.y.push(null);}
   for(const curve of nfe){curve.x.push(null);curve.y.push(null);}
   continue;
  }
  for(let band=0;band<emptyLatticeBasis.length;band++){
   const g=emptyLatticeBasis[band];
   const q=[point.k[0]+g[0]*2*Math.PI/a,point.k[1]+g[1]*2*Math.PI/a,point.k[2]+g[2]*2*Math.PI/a];
   el[band].x.push(point.x);
   el[band].y.push(kinetic*(q[0]*q[0]+q[1]*q[1]+q[2]*q[2])-fermi);
  }
  const hamiltonian=FCC_G_BASIS.map((g,i)=>{
   const q=[point.k[0]+g[0]*2*Math.PI/a,point.k[1]+g[1]*2*Math.PI/a,point.k[2]+g[2]*2*Math.PI/a];
   const row=FCC_G_BASIS.map((other,j)=>i===j?0:fccFourierComponent(g.map((value,index)=>value-other[index]),v111,v200));
   row[i]=kinetic*(q[0]*q[0]+q[1]*q[1]+q[2]*q[2]);
   return row;
  });
  const nfeEnergies=symmetricEigenvalues(hamiltonian);
  for(let band=0;band<nfeBandCount;band++){
   nfe[band].x.push(point.x);nfe[band].y.push(nfeEnergies[band]-fermi);
  }
 }
 renderModelChart("emptyLatticeChart",el,route,"#76d8d1");
 renderModelChart("nearlyFreeChart",nfe,route,"#b7ef55");
 renderTightBinding(route,a,{es:Number.parseFloat($("tbEs")?.value),ep:Number.parseFloat($("tbEp")?.value),vss:Number.parseFloat($("tbVss")?.value),vsp:Number.parseFloat($("tbVsp")?.value),vpps:Number.parseFloat($("tbVpps")?.value),vppp:Number.parseFloat($("tbVppp")?.value)});
 renderPseudoPotential(route,a,getModelParameter("pseudoCoreRadius",1.16,0.5,2));
 $("modelEnergyReference").textContent="Reticolo AFLOW: a = "+a.toFixed(3).replace(".",",")+" \u00C5 \u00B7 E_F del gas libero = "+fermi.toFixed(2)+" eV \u00B7 percorso e "+Math.max(6,Math.min(80,Math.round(Number(nkpts)||20)))+" punti per tratto.";
}
function updateTheoreticalBands(){
 saveMaterialModelSettings();
 if(["Si","C","NaCl"].includes(currentBandMaterial)){renderSiliconModels(currentAlKPath||DEFAULT_FCC_KPATH,aluminumLatticeConstant,currentAlKPointsPerSegment);return;}
 renderBandModels(currentAlKPath||DEFAULT_FCC_KPATH,aluminumLatticeConstant,currentAlKPointsPerSegment);
}
document.addEventListener("click",event=>{if(event.target.closest("#updateBandModels"))updateTheoreticalBands();});
document.addEventListener("change",event=>{if(MATERIAL_MODEL_CONTROL_IDS.includes(event.target.id))updateTheoreticalBands();});
function drawAluminumViews(a=aluminumLatticeConstant,material='Al'){
 const h=a/2;
 const corners=[];
 for(const x of [-h,h])for(const y of [-h,h])for(const z of [-h,h])corners.push([x,y,z]);
 const faces=[[h,0,0],[-h,0,0],[0,h,0],[0,-h,0],[0,0,h],[0,0,-h]],edgeCenters=[[h,h,0],[h,-h,0],[-h,h,0],[-h,-h,0],[h,0,h],[h,0,-h],[-h,0,h],[-h,0,-h],[0,h,h],[0,h,-h],[0,-h,h],[0,-h,-h]];const atoms=material==="NaCl"?corners.concat(faces,edgeCenters,[[0,0,0]]):["Si","C"].includes(material)?[[-h,-h,-h],[-h,h,h],[h,-h,h],[h,h,-h],[-h/2,-h/2,-h/2],[-h/2,h/2,h/2],[h/2,-h/2,h/2],[h/2,h/2,-h/2]]:corners.concat([[h,0,0],[-h,0,0],[0,h,0],[0,-h,0],[0,0,h],[0,0,-h]]);
 const edges=[];
 for(let i=0;i<corners.length;i++)for(let j=i+1;j<corners.length;j++){
  const diff=corners[i].filter((v,k)=>v!==corners[j][k]).length;
  if(diff===1)edges.push([i,j]);
 }
 const lx=[],ly=[],lz=[];
 edges.forEach(([i,j])=>{lx.push(corners[i][0],corners[j][0],null);ly.push(corners[i][1],corners[j][1],null);lz.push(corners[i][2],corners[j][2],null)});
 const atomTraces=material==="NaCl"?[corners.concat(faces),edgeCenters.concat([[0,0,0]])].map((group,i)=>({type:"scatter3d",mode:"markers",x:group.map(p=>p[0]),y:group.map(p=>p[1]),z:group.map(p=>p[2]),marker:{size:8,color:i===0?"#79b9ff":"#f2a36f",line:{color:"#eaf2f8",width:1}},name:i===0?"Cl · sottoreticolo FCC":"Na · sottoreticolo FCC"})):["Si","C"].includes(material)?[0,1].map(sub=>{const group=atoms.slice(sub*4,sub*4+4);return {type:"scatter3d",mode:"markers",x:group.map(p=>p[0]),y:group.map(p=>p[1]),z:group.map(p=>p[2]),marker:{size:8,color:sub===0?"#79b9ff":"#f2a36f",line:{color:"#eaf2f8",width:1}},name:sub===0?material+" · sottoreticolo A":material+" · sottoreticolo B"};}):[{type:"scatter3d",mode:"markers",x:atoms.map(p=>p[0]),y:atoms.map(p=>p[1]),z:atoms.map(p=>p[2]),marker:{size:8,color:"#79b9ff"},name:material}];
 Plotly.newPlot('alCell3d',[
  {type:'scatter3d',mode:'lines',x:lx,y:ly,z:lz,line:{color:'#b7ef55',width:5},hoverinfo:'skip',name:'Cella convenzionale'},...atomTraces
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
