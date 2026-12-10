/* CrimpClinic: pure domain functions, no network dependencies. */
(function(root){
'use strict';
const TYPES=['Boulder','Board','Trave'], MODES=['Alzate da terra','Sospensioni','Repeaters'];
const typeLabel=t=>t==='Board'?'Circuiti/Lead':t;
const COLORS={climb:'#FF8038',trave:'#BFC5CF'};
const dateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dateFrom=s=>new Date(s+'T12:00:00');
const addDays=(s,n)=>{const d=dateFrom(s);d.setDate(d.getDate()+n);return dateKey(d)};
const today=()=>dateKey(new Date());
const validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(dateFrom(s).getTime())&&dateKey(dateFrom(s))===s;
const weekStart=s=>addDays(s,-((dateFrom(s).getDay()+6)%7));
const positive=(v,min=0)=>typeof v==='number'&&Number.isFinite(v)&&v>min;
const integer=(v,min=0)=>Number.isInteger(v)&&v>=min;
const isColor=v=>typeof v==='string'&&/^#[a-f\d]{6}$/i.test(v);
const format=(v,d=1)=>Number.isFinite(v)?v.toLocaleString('it-IT',{maximumFractionDigits:d}):'—';
const fmtDate=s=>dateFrom(s).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
const timeHands=r=>r.sets*r.reps*r.seconds*r.hands;
const relative=r=>r.kg/(r.bw/2);
const volume=r=>r.type==='Trave'?timeHands(r)*relative(r):r.moves;
// All scores are derived from raw blocks using the selected global calibration.
const DEFAULT_CALIBRATION=Object.freeze({divisor:3,exponent:2.5});
const LEGACY_CALIBRATION=Object.freeze({divisor:1,exponent:1});
function validCalibration(c){return !!c&&typeof c.divisor==='number'&&Number.isFinite(c.divisor)&&c.divisor>=0.5&&c.divisor<=30&&typeof c.exponent==='number'&&Number.isFinite(c.exponent)&&c.exponent>=1&&c.exponent<=5;}
function normalizeCalibration(c){if(c===undefined)return {...DEFAULT_CALIBRATION};if(!validCalibration(c))throw Error('Calibrazione non valida. Divisore 0,5–30; esponente 1–5.');return {divisor:c.divisor,exponent:c.exponent};}
const linearLoad=r=>volume(r)*r.rpe;
function load(r,c=DEFAULT_CALIBRATION){return volume(r)*(10*Math.pow(r.rpe/10,c.exponent))/(r.type==='Trave'?c.divisor:1);}
function summary(records,kind,c=DEFAULT_CALIBRATION){
 const rs=records.filter(r=>kind==='trave'?r.type==='Trave':r.type!=='Trave');
 const v=rs.reduce((s,r)=>s+volume(r),0),l=rs.reduce((s,r)=>s+load(r,c),0),linear=rs.reduce((s,r)=>s+linearLoad(r),0);
 return {volume:v,load:l,rpe:v>0?linear/v:null,moves:kind==='climb'?v:0,time:kind==='trave'?rs.reduce((s,r)=>s+timeHands(r),0):0,forceTime:kind==='trave'?rs.reduce((s,r)=>s+r.kg*timeHands(r),0):0,peak:kind==='trave'&&rs.length?Math.max(...rs.map(r=>r.kg)):null,days:new Set(rs.map(r=>r.date)).size,blocks:rs.length};
}
function validRecord(r){
 return r&&typeof r.id==='string'&&r.id.length>0&&validDate(r.date)&&TYPES.includes(r.type)&&integer(r.rpe)&&r.rpe<=10&&(r.type==='Trave'?MODES.includes(r.mode)&&positive(r.bw)&&positive(r.kg)&&positive(r.seconds)&&integer(r.sets,1)&&integer(r.reps,1)&&[1,2].includes(r.hands)&&Number.isFinite(linearLoad(r))&&Number.isFinite(load(r,{divisor:0.5,exponent:1})):integer(r.moves)&&Number.isFinite(linearLoad(r))&&Number.isFinite(load(r,{divisor:0.5,exponent:1})));
}
function newDraft(date=today(),type='Boulder'){return {date,type,mode:'Alzate da terra',moves:'',kg:'',sets:'1',reps:'1',seconds:'3',hands:1,rpe:null,edit:null,dirty:false}}
function makeRecord(d,bw,id){
 if(!d||!validDate(d.date)||d.date>today()||!TYPES.includes(d.type)||!integer(d.rpe)||d.rpe>10)throw Error('Seleziona un RPE e una data valida.');
 const n=k=>d[k]!==''&&d[k]!==null&&d[k]!==undefined?Number(d[k]):NaN;
 const r={id,date:d.date,type:d.type,rpe:d.rpe};
 if(d.type==='Trave')Object.assign(r,{mode:d.mode,kg:n('kg'),sets:n('sets'),reps:n('reps'),seconds:n('seconds'),hands:Number(d.hands),bw});else r.moves=n('moves');
 if(!validRecord(r))throw Error('Inserisci valori validi: movimenti interi non negativi; per la trave kg, durata, serie e ripetizioni positivi.');return r;
}
function defaultState(){return {version:2,profile:{name:'Francesco',bw:70,theme:'auto',colors:{...COLORS},calibration:{...DEFAULT_CALIBRATION}},records:[],templates:[],draft:null,demo:false}}
// Templates contain prescriptions only, never dated records or a historical body weight.
function templateBlock(b,type){
 if(!b||b.type!==type)throw Error('Disciplina del modello non valida.');
 const r=makeRecord({...b,date:today()},70,'template');
 return r.type==='Trave'?{type:r.type,mode:r.mode,kg:r.kg,sets:r.sets,reps:r.reps,seconds:r.seconds,hands:r.hands,rpe:r.rpe}:{type:r.type,moves:r.moves,rpe:r.rpe};
}
function normalizeTemplate(t){
 if(!t||typeof t.id!=='string'||!t.id||typeof t.name!=='string'||!t.name.trim()||!TYPES.includes(t.type)||!Array.isArray(t.blocks)||!t.blocks.length)throw Error('Modello non valido: inserisci nome, disciplina e almeno un blocco.');
 return {id:t.id,name:t.name.trim().slice(0,80),type:t.type,blocks:t.blocks.map(b=>templateBlock(b,t.type))};
}
function templateRecords(blocks,date,bw,ids){
 if(!Array.isArray(blocks)||blocks.length!==ids.length||new Set(ids).size!==ids.length)throw Error('Blocchi non validi.');
 return blocks.map((b,i)=>makeRecord({...b,date},bw,ids[i]));
}
function normalizeBackup(o){
 if(!o||o.version!==2||!o.profile||!Array.isArray(o.records)||!o.records.every(validRecord)||new Set(o.records.map(r=>r.id)).size!==o.records.length)throw Error('Backup non valido o incompatibile.');
 let p=o.profile;if(typeof p.name!=='string'||!positive(p.bw)||!['auto','dark','light'].includes(p.theme)||!isColor(p.colors?.climb)||!isColor(p.colors?.trave))throw Error('Profilo del backup non valido.');
 let templates=o.templates===undefined?[]:o.templates;if(!Array.isArray(templates))throw Error('Modelli del backup non validi.');templates=templates.map(normalizeTemplate);if(new Set(templates.map(t=>t.id)).size!==templates.length)throw Error('Modelli duplicati nel backup.');
 let draft=null;if(o.draft&&validDate(o.draft.date)&&TYPES.includes(o.draft.type)&&MODES.includes(o.draft.mode)){const d=o.draft;draft={...newDraft(d.date,d.type),mode:d.mode};for(const k of ['moves','kg','sets','reps','seconds'])if(typeof d[k]==='string'||typeof d[k]==='number')draft[k]=String(d[k]);draft.hands=[1,2].includes(d.hands)?d.hands:1;draft.dirty=d.dirty===true;draft.rpe=integer(d.rpe)&&d.rpe<=10?d.rpe:null;draft.edit=typeof d.edit==='string'&&o.records.some(r=>r.id===d.edit&&r.date===d.date)?d.edit:null;}
 return {version:2,profile:{name:p.name.trim().slice(0,40)||'Francesco',bw:p.bw,theme:p.theme,colors:{climb:p.colors.climb.toUpperCase(),trave:p.colors.trave.toUpperCase()},calibration:normalizeCalibration(p.calibration)},records:o.records.map(r=>{let base={id:r.id,date:r.date,type:r.type,rpe:r.rpe};return r.type==='Trave'?{...base,mode:r.mode,kg:r.kg,sets:r.sets,reps:r.reps,seconds:r.seconds,hands:r.hands,bw:r.bw}:{...base,moves:r.moves}}),templates,draft,demo:o.demo===true};
}
function csv(records,c=DEFAULT_CALIBRATION){
 const cols=['Data','ID','Disciplina','Esercizio','Movimenti','RPE_locale','Kg_per_mano','Serie','Rip_per_serie_per_mano','Secondi_per_rip','Mani','Peso_corporeo_kg','Intensita_riferimento_percento','Tempo_s_mano','Forza_tempo_kgf_s','Carico_esterno_normalizzato','Carico_arrampicata_UA','Carico_trave_UA','Divisore_temporale_trave','Esponente_RPE'];
 const q=v=>{if(v===null||v===undefined)return '';if(typeof v==='number')return String(v).replace('.',',');let s=String(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 return '\uFEFF'+[cols.join(';'),...records.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(r=>{let t=r.type==='Trave';return [r.date,r.id,typeLabel(r.type),t?r.mode:'',t?'':r.moves,r.rpe,t?r.kg:'',t?r.sets:'',t?r.reps:'',t?r.seconds:'',t?r.hands:'',t?r.bw:'',t?relative(r)*100:'',t?timeHands(r):'',t?r.kg*timeHands(r):'',t?volume(r):'',t?'':load(r,c),t?load(r,c):'',c.divisor,c.exponent].map(q).join(';')})].join('\r\n');
}
const api={DEFAULT_CALIBRATION,LEGACY_CALIBRATION,validCalibration,normalizeCalibration,TYPES,MODES,typeLabel,COLORS,dateKey,dateFrom,addDays,today,validDate,weekStart,format,fmtDate,timeHands,relative,volume,load,summary,validRecord,newDraft,makeRecord,defaultState,normalizeBackup,csv,isColor,normalizeTemplate,templateBlock,templateRecords};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CL=api;
})(globalThis);
