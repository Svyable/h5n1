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

// Shortest longitudinal path, eased in/out. Exact destination at completion.
export function interpolateCamera(from,to,progress){
 const a=sanitizeCamera(from.lon,from.lat),b=sanitizeCamera(to.lon,to.lat);
 const t=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):1;
 if(t===0)return a;if(t===1)return b;
 const delta=((b.lon-a.lon+540)%360)-180,e=t*t*(3-2*t);
 return sanitizeCamera(a.lon+delta*e,a.lat+(b.lat-a.lat)*e);
}
