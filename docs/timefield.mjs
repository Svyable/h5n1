// Timefield: disease-independent temporal filtering for aggregate public reports.
// Two clocks: retrospective event years and dated source publications.
export function timeBounds(dataset,clock){
 const vals=clock==="history"?dataset.history.map(r=>r.year):[...dataset.reports,...dataset.metrics].map(r=>dataset.sources[r.source]?.date).filter(Boolean).map(dayNumber);
 const fallback=clock==="history"?Number(dataset.asOf.slice(0,4)):dayNumber(dataset.asOf);
 if(!vals.length)return [fallback,fallback];
 return [Math.min(...vals),clock==="history"?Math.max(...vals):Math.max(...vals,fallback)];
}
export function dayNumber(s){return Date.parse(s+"T00:00:00Z")/86400000}
export function isoDay(n){return new Date(n*86400000).toISOString().slice(0,10)}
export function selectRecords(dataset,{clock,value,accumulate=false,includeUndated=false}){
 if(clock==="history")return dataset.history.filter(r=>accumulate?r.year<=value:r.year===value);
 return dataset.reports.filter(r=>{
  const date=dataset.sources[r.source]?.date;
  if(!date)return includeUndated&&value===dayNumber(dataset.asOf);
  const n=dayNumber(date);return accumulate?n<=value:n===value;
 });
}
export function selectMetrics(dataset,clock,value,accumulate=true){
 if(clock==="history")return [];
 return dataset.metrics.filter(m=>{const date=dataset.sources[m.source]?.date;return date&&(accumulate?dayNumber(date)<=value:dayNumber(date)===value)});
}
export function regionalState(records,region){
 const own=records.filter(r=>r.region===region);
 return own.some(r=>r.status==="Reported")?"reported":own.length?"context":"unknown";
}

// Navigate existing dated records, not an interpolated disease trajectory.
export function nextEvidencePeriod(periods,value,direction){
 const sorted=[...new Set(periods)].filter(Number.isFinite).sort((a,b)=>a-b);
 return direction<0?[...sorted].reverse().find(n=>n<value)??value:sorted.find(n=>n>value)??value;
}
