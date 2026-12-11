// Evidence identity and provenance helpers. Metadata only; no clinical inference.
export async function snapshotDigest(bytes,subtle=globalThis.crypto?.subtle){
 if(!subtle)return null;
 try{const digest=await subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,"0")).join("")}catch{return null}
}
export function snapshotMatch(requested,actual){
 if(requested===null||requested==="")return "unpinned";
 if(!/^[0-9a-f]{64}$/.test(requested))return "invalid";
 if(!actual)return "unavailable";
 return requested===actual?"match":"mismatch";
}
export function snapshotAge(asOf,now){
 const a=Date.parse(asOf+"T00:00:00Z"),b=Date.parse(now+"T00:00:00Z");
 if(!Number.isFinite(a)||!Number.isFinite(b))return null;
 return Math.floor((b-a)/86400000);
}
export function provenance(record,source,clock){
 return {recordId:record.id??null,clock,scope:record.scope,publicationDate:source.date??null,
 eventYear:clock==="history"?record.year:null,publisher:source.name,url:source.url,
 publisherCheckDate:source.checkedOn??null,publisherCheckStatus:source.checkStatus??"Not recorded",
 interpretationReview:"Independent scientific review not established"};
}
export function buildReceipt({dataset,digest,view,records,metrics=[]}){
 const sourceIds=[...new Set([...records,...metrics].map(r=>r.source))].sort();
 const sources=Object.fromEntries(sourceIds.map(id=>[id,dataset.sources[id]]));
 return {format:"outbreak-atlas-evidence-receipt",version:1,snapshot:{asOf:dataset.asOf,revision:dataset.revision??null,sha256:digest??null},view:{...view},records:records.map(r=>({...r})),metrics:metrics.map(m=>({...m})),sources,
 limitations:["Curated snapshot, not a live feed.","A digest identifies bytes; it does not authenticate publisher claims.","Records and headline totals have different scopes; do not sum them.","Empty selection does not establish absence.","Independent scientific review not established."]};
}
