// Evidence Ledger: pure metadata validation and coverage analysis.
// Counts describe records in the dataset, never infections, incidence or risk.
const validDate=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const nonblank=v=>typeof v==="string"&&v.trim().length>0;
export function validateSnapshot(d){
 const errors=[];
 if(!d||typeof d!=="object")return ["Snapshot must be an object"];
 if(!validDate(d.asOf))errors.push("Invalid snapshot date");
 if(!d.sources||typeof d.sources!=="object"||Array.isArray(d.sources))return [...errors,"Sources must be a registry"];
 for(const [id,s] of Object.entries(d.sources)){
  if(!s||!nonblank(s.name)||!nonblank(s.url)||!/^https:\/\//.test(s.url))errors.push("Invalid source: "+id);
  if(s&&s.date!==null&&(!validDate(s.date)||s.date>d.asOf))errors.push("Invalid or future source date: "+id);
  if(s?.checkedOn!==undefined&&(!validDate(s.checkedOn)||!nonblank(s.checkStatus)))errors.push("Invalid source verification metadata: "+id);
 }
 const ids=new Set();
 for(const key of ["reports","history","metrics"]){
  if(!Array.isArray(d[key])){errors.push("Missing array: "+key);continue}
  for(const r of d[key]){
   if(!r||!Object.hasOwn(d.sources,r.source)){errors.push("Unknown source in "+key);continue}
   if(key==="metrics"){for(const field of ["value","label","scope"])if(!nonblank(r[field]))errors.push("Missing metric "+field);continue}
   for(const field of ["id","region","host","title","status","text","scope"])if(!nonblank(r[field]))errors.push("Missing "+field+" in "+key);
   if(ids.has(r.id))errors.push("Duplicate record ID: "+r.id);ids.add(r.id);
   if(key==="history"&&(!Number.isInteger(r.year)||r.year<1||r.year>Number(typeof d.asOf==="string"?d.asOf.slice(0,4):NaN)))errors.push("Invalid event year: "+r.id);
  }
 }
 if(d.resources!==undefined){
  if(!Array.isArray(d.resources))errors.push("Resources must be an array");
  else for(const r of d.resources){
   if(!r||!Object.hasOwn(d.sources,r.source)){errors.push("Unknown resource source");continue}
   for(const field of ["id","section","category","title","scope","summary","limitation","review"])if(!nonblank(r[field]))errors.push("Missing resource "+field);
   if(ids.has(r.id))errors.push("Duplicate record ID: "+r.id);ids.add(r.id);
  }
 }
 return errors;
}
export function coverageBins(d,{clock,host="All hosts",region="All regions"}){
 const counts=new Map();
 const rows=clock==="history"?d.history:d.reports;
 for(const r of rows){
  if(host!=="All hosts"&&r.host!==host||region!=="All regions"&&r.region!==region)continue;
  const key=clock==="history"?r.year:d.sources[r.source]?.date;
  if(key===null||key===undefined)continue;
  counts.set(key,(counts.get(key)||0)+1);
 }
 return [...counts].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([time,count])=>({time,count}));
}
export function sourceCoverage(d,records){
 const used=new Set(records.map(r=>r.source));
 return Object.entries(d.sources).filter(([id])=>used.has(id)).map(([id,s])=>({id,name:s.name,date:s.date,url:s.url,records:records.filter(r=>r.source===id).length})).sort((a,b)=>a.name.localeCompare(b.name));
}

export function sourceAudit(d){
 const sources=Object.values(d.sources),checked=sources.filter(s=>s.checkedOn&&s.checkStatus);
 return {total:sources.length,checked:checked.length,unchecked:sources.length-checked.length,undated:sources.filter(s=>!s.date).length};
}
export function searchResources(resources,query="",section=""){
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return resources.filter(r=>(!section||r.section===section)&&terms.every(t=>[r.category,r.title,r.scope,r.summary,r.limitation].join(" ").toLowerCase().includes(t)));
}
