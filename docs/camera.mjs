// Presentation-only globe camera and canvas quality. No disease data.
export const defaultCamera=Object.freeze({lon:10,lat:20});
export const qualities=Object.freeze(["low","auto","high"]);
export function sanitizeCamera(lon,lat){
 if(!Number.isFinite(lon)||!Number.isFinite(lat))return {...defaultCamera};
 return {lon:Math.round((((lon+180)%360+360)%360-180)*100)/100,lat:Math.round(Math.max(-85,Math.min(85,lat))*100)/100};
}
export function readCamera(params){
 const a=params.get("lon"),b=params.get("lat");
 return a===null||b===null||!a.trim()||!b.trim()?null:sanitizeCamera(Number(a),Number(b));
}
export function readQuality(params){const q=params.get("quality");return qualities.includes(q)?q:"auto"}
export function writeCamera(params,camera,quality){
 const c=sanitizeCamera(camera.lon,camera.lat);params.set("lon",String(c.lon));params.set("lat",String(c.lat));params.set("quality",qualities.includes(quality)?quality:"auto");return params;
}
export function pixelRatio(quality,dpr=1){
 const n=Number.isFinite(dpr)&&dpr>0?dpr:1;
 return quality==="low"?1:quality==="high"?Math.min(3,Math.max(2,n)):Math.min(2,Math.max(1,n));
}
