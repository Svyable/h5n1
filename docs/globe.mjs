// Outbreak Atlas: reusable orthographic geography, no disease-specific inputs.
import {validateBasemap,basemapPath} from './basemap.mjs';
import {createAssetLoader,defaults} from './display-runtime.mjs';
import {sanitizeCamera,pixelRatio,interpolateCamera} from './camera.mjs';
const rad=Math.PI/180;
export const regionCenters=Object.freeze({"North America":[-100,45],"South America":[-60,-15],"Europe":[20,52],"Africa":[20,4],"Asia":[100,40],"Oceania":[140,-25]});
export function project(lon,lat,centerLon,centerLat){
 const a=lat*rad,b=centerLat*rad,d=(lon-centerLon)*rad;
 const x=Math.cos(a)*Math.sin(d),y=Math.cos(b)*Math.sin(a)-Math.sin(b)*Math.cos(a)*Math.cos(d),z=Math.sin(b)*Math.sin(a)+Math.cos(b)*Math.cos(a)*Math.cos(d);
 return {x,y,z,visible:z>=0};
}
export function decodeArcs(topology){
 const {scale,translate}=topology.transform;
 return topology.arcs.map(arc=>{let x=0,y=0;return arc.map(([dx,dy])=>{x+=dx;y+=dy;return [x*scale[0]+translate[0],y*scale[1]+translate[1]]})});
}
export function normalizeView(lon,lat){return [((lon+180)%360+360)%360-180,Math.max(-85,Math.min(85,lat))]}
export function mountGlobe({canvas,status,fallback,selectRegion,onStatus=()=>{},onCamera=()=>{},onRender=()=>{}}){
 const ctx=canvas.getContext("2d");let lon=10,lat=20,arcs=null,states={},selected="",drag=null,points=[];
 const center=[320,220],radius=185;
 let scheduled=false,display={...defaults},quality='auto',flight=null,target={lon,lat};
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const meridians=Array.from({length:12},(_,j)=>Array.from({length:91},(_,i)=>[j*30-180,i*2-90]));
 const parallels=Array.from({length:5},(_,j)=>Array.from({length:181},(_,i)=>[i*2-180,j*30-60]));
 function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw()})}
 function screen(p){return [center[0]+radius*p.x,center[1]-radius*p.y]}
 function path(coords){ctx.beginPath();let drawing=false;for(const [a,b] of coords){const p=project(a,b,lon,lat);if(!p.visible){drawing=false;continue}const [x,y]=screen(p);if(drawing)ctx.lineTo(x,y);else ctx.moveTo(x,y);drawing=true}ctx.stroke()}
 function draw(){
  if(!arcs||!ctx)return;
  const started=performance.now();const ratio=pixelRatio(quality,window.devicePixelRatio||1);if(canvas.width!==Math.round(640*ratio)||canvas.height!==Math.round(470*ratio)){canvas.width=Math.round(640*ratio);canvas.height=Math.round(470*ratio)}ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,640,470);ctx.save();
  const halo=ctx.createRadialGradient(320,220,radius-2,320,220,radius+24);halo.addColorStop(0,"rgba(83,190,215,.22)");halo.addColorStop(1,"rgba(83,190,215,0)");ctx.fillStyle=halo;ctx.beginPath();ctx.arc(...center,radius+24,0,Math.PI*2);ctx.fill();
  const grad=ctx.createRadialGradient(245,140,12,320,220,radius);grad.addColorStop(0,"#28647a");grad.addColorStop(.54,"#153b50");grad.addColorStop(1,"#071724");
  ctx.beginPath();ctx.arc(...center,radius,0,2*Math.PI);ctx.fillStyle=grad;ctx.fill();ctx.clip();
  // Illustrative fixed lighting, not satellite imagery or local solar time.
  const limb=ctx.createRadialGradient(320,220,radius*.74,320,220,radius);limb.addColorStop(0,"rgba(0,0,0,0)");limb.addColorStop(1,"rgba(3,10,18,.38)");ctx.fillStyle=limb;ctx.fillRect(135,35,370,370);
  ctx.lineWidth=.65;ctx.strokeStyle="#456b7d";
  if(display.grid)for(const line of meridians)path(line);
  if(display.grid)for(const line of parallels)path(line);
  ctx.strokeStyle="#8ebcb8";ctx.lineWidth=1.1;for(const arc of arcs)path(arc);
  ctx.restore();ctx.beginPath();ctx.arc(...center,radius,0,2*Math.PI);ctx.strokeStyle="#79aebc";ctx.stroke();
  points=[];ctx.font="12px system-ui";ctx.textAlign="center";
  if(display.markers)for(const [name,[a,b]] of Object.entries(regionCenters)){const p=project(a,b,lon,lat);if(p.z<.07)continue;const [x,y]=screen(p),state=states[name]||"unknown",color=state==="reported"?"#ffc47c":state==="context"?"#78e3da":"#9ab1bc";points.push({name,x,y});ctx.beginPath();ctx.arc(x,y,7,0,2*Math.PI);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=selected===name?"#ffffff":"#07121c";ctx.lineWidth=selected===name?3:1.5;ctx.stroke();ctx.strokeStyle="#07121c";ctx.lineWidth=3;if(display.labels){ctx.strokeText(name,x,y-13);ctx.fillStyle="#eaf5fa";ctx.fillText(name,x,y-13)}}
  ctx.fillStyle="#a6bdca";ctx.font="11px system-ui";ctx.fillText("Natural Earth coastline · regional reporting markers, not outbreak sites",320,445);onRender({ms:performance.now()-started,width:canvas.width,height:canvas.height,quality});
 }
 function cancelFlight(){if(flight!==null){cancelAnimationFrame(flight);flight=null}}
 function view(a,b){cancelFlight();const c=sanitizeCamera(a,b);target=c;lon=c.lon;lat=c.lat;onCamera(c);schedule()}
 function fly(a,b){
  const c=sanitizeCamera(a,b);
  if(motion.matches||!arcs){view(c.lon,c.lat);return}
  cancelFlight();const from={lon,lat};target=c;onCamera(c);
  const start=performance.now(),duration=360;
  function frame(now){
   if(motion.matches){view(c.lon,c.lat);return}
   const t=Math.min(1,Math.max(0,(now-start)/duration)),p=interpolateCamera(from,c,t);
   lon=p.lon;lat=p.lat;schedule();
   flight=t<1?requestAnimationFrame(frame):null;
  }
  flight=requestAnimationFrame(frame);
 }
 function pos(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*470/r.height]}
 canvas.addEventListener("pointerdown",e=>{if(e.button!==0)return;if(flight!==null)view(lon,lat);drag={x:e.clientX,y:e.clientY,lon,lat,moved:false};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>4)drag.moved=true;if(drag.moved)view(drag.lon-dx*.45,drag.lat+dy*.45)});
 canvas.addEventListener("pointerup",e=>{if(!drag)return;if(!drag.moved){const [x,y]=pos(e),p=points.find(p=>Math.hypot(p.x-x,p.y-y)<14);if(p)selectRegion(p.name)}drag=null});
 canvas.addEventListener("pointercancel",()=>{drag=null});canvas.addEventListener("lostpointercapture",()=>{drag=null});
 canvas.addEventListener("keydown",e=>{const offsets={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,15],ArrowDown:[0,-15]};if(offsets[e.key]){e.preventDefault();view(lon+offsets[e.key][0],lat+offsets[e.key][1])}});
 const loader=createAssetLoader({
 load:async signal=>{const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);const abort=()=>controller.abort();signal.addEventListener("abort",abort,{once:true});try{const r=await fetch(basemapPath,{signal:controller.signal});if(!r.ok)throw Error("Basemap unavailable");return await r.json()}finally{clearTimeout(timeout);signal.removeEventListener("abort",abort)}},
 validate:validateBasemap,
 onState:s=>{onStatus(s.status);if(s.status==="ready"){arcs=decodeArcs(s.value);canvas.hidden=false;fallback.hidden=true;status.textContent="Geographic coastlines loaded · drag or use arrow keys to orbit. Markers represent broad regions.";schedule()}else{arcs=null;points=[];canvas.hidden=true;fallback.hidden=false;status.textContent=s.status==="loading"?"Loading geographic basemap · schematic view available.":"Geographic basemap unavailable · schematic fallback shown."}}
 });
 if(ctx)loader.start();else{status.textContent="Canvas unavailable · schematic fallback shown.";onStatus("fallback")}

 return {getCamera(){return {...target}},setCamera(c){view(c.lon,c.lat)},setQuality(q){quality=q;schedule()},retry(){if(ctx)return loader.start();onStatus("fallback")},setDisplay(next){display={...defaults,...next};schedule()},update(next,region){states=next;selected=region;schedule()},focus(region){if(regionCenters[region])fly(...regionCenters[region])},reset(){fly(10,20)},rotate(delta){fly(target.lon+delta,target.lat)}};
}
