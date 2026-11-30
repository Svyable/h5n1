// Validate non-biological Natural Earth topology before use.
export function validateBasemap(t){
 if(!t||t.type!=="Topology"||!Array.isArray(t.arcs)||!t.arcs.length)return false;
 const tr=t.transform;
 if(!tr||!Array.isArray(tr.scale)||!Array.isArray(tr.translate)||tr.scale.length!==2||tr.translate.length!==2||![...tr.scale,...tr.translate].every(Number.isFinite)||tr.scale.some(n=>n<=0))return false;
 return t.arcs.every(a=>Array.isArray(a)&&a.length>=2&&a.every(p=>Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1])));
}
export const basemapPath="./assets/land-110m.json";
