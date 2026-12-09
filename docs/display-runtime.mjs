// Generic latest-request-wins asset loader. Independent of any health data.
export function createAssetLoader({load,validate=()=>true,onState=()=>{}}){
 let generation=0,controller=null,state={status:"idle"};
 function publish(next){state=next;onState(next)}
 async function start(){
  const id=++generation;controller?.abort();const own=new AbortController();controller=own;publish({status:"loading"});
  try{const value=await load(own.signal);if(id!==generation)return;if(!validate(value))throw Error("Invalid asset");publish({status:"ready",value})}
  catch{if(id===generation)publish({status:"fallback"})}
 }
 return {start,cancel(){generation++;controller?.abort();publish({status:"idle"})},getState:()=>state};
}
export const defaults=Object.freeze({grid:true,labels:true,markers:true});
export function readDisplay(params){
 return Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,params.get(k)==="0"?false:params.get(k)==="1"?true:v]));
}
export function writeDisplay(params,display){for(const k of Object.keys(defaults))params.set(k,display[k]?"1":"0");return params}
export function displayPreset(name){return name==="clean"?{grid:false,labels:false,markers:true}:{...defaults}}
