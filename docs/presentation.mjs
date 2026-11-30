// Disease-independent presentation configuration.
export function hostCatalog(dataset){
 const configured=dataset.presentation?.hosts??[];
 const map=new Map();
 for(const h of configured){if(h&&typeof h.name==="string"&&h.name.trim()&&h.name!=="All hosts")map.set(h.name,typeof h.description==="string"?h.description:"")}
 for(const r of [...(dataset.history??[]),...(dataset.reports??[])])if(r.host&&r.host!=="All hosts"&&!map.has(r.host))map.set(r.host,"Loaded evidence category.");
 return [...map].map(([name,description])=>({name,description}));
}
export function displayIdentity(dataset){
 return {name:dataset.disease?.name||"Outbreak",subtitle:dataset.disease?.subtitle||"One Health observatory",review:dataset.disease?.review||"Review status unspecified"};
}
