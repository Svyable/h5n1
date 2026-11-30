// Shared observatory state; no pathogen-specific assumptions.
export function readView(params,{clocks,hosts,regions,bounds,defaults}){
 const clock=clocks.includes(params.get("clock"))?params.get("clock"):defaults.clock;
 const [min,max]=bounds(clock);
 const raw=params.get("at"),v=raw===null?NaN:Number(raw);
 return {clock,value:Number.isInteger(v)&&v>=min&&v<=max?v:max,
  mode:["period","cumulative"].includes(params.get("mode"))?params.get("mode"):(clock==="history"?"period":"cumulative"),
  host:hosts.includes(params.get("host"))?params.get("host"):defaults.host,
  region:regions.includes(params.get("region"))?params.get("region"):defaults.region,
  includeUndated:clock==="reports"&&params.get("undated")==="1"};
}
export function encodeView(v){return new URLSearchParams({clock:v.clock,at:String(v.value),mode:v.mode,host:v.host,region:v.region,undated:v.includeUndated?"1":"0"})}
export function csvCell(value){let s=String(value??"");if(/^[\s]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
export function evidenceCSV(records,sources,clock){
 const header=["record_id","region","host","title","status","scope","event_year","source_publication_date","source_url","summary"];
 return [header,...records.map(r=>[r.id,r.region,r.host,r.title,r.status,r.scope,clock==="history"?r.year:"",sources[r.source].date??"",sources[r.source].url,r.text])].map(row=>row.map(csvCell).join(",")).join("\r\n")+"\r\n";
}
