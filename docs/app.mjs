
import {timeBounds,dayNumber,isoDay,selectRecords,selectMetrics,regionalState,nextEvidencePeriod} from "./timefield.mjs";
import {mountGlobe} from "./globe.mjs";
import {snapshotDigest,snapshotMatch,snapshotAge,provenance,buildReceipt} from "./evidence-receipt.mjs";
import {readCamera,readQuality,writeCamera} from "./camera.mjs";
import {readDisplay,writeDisplay,displayPreset} from "./display-runtime.mjs";
import {hostCatalog,displayIdentity} from "./presentation.mjs";
import {readView,encodeView,evidenceCSV} from "./view-state.mjs";
import {validateSnapshot,coverageBins,sourceCoverage,sourceAudit,searchResources} from "./ledger.mjs";
let data,digest=null;
try{const response=await fetch("./snapshot.json",{signal:AbortSignal.timeout(15000)});if(!response.ok)throw Error("Snapshot request failed");const bytes=await response.arrayBuffer();data=JSON.parse(new TextDecoder().decode(bytes));digest=await snapshotDigest(bytes);const errors=validateSnapshot(data);if(errors.length)throw Error(errors.join("; "))}
catch(e){document.getElementById("reports").textContent="Evidence unavailable. The snapshot failed to load or validate. No disease status can be inferred.";document.getElementById("basemap-status").textContent="Snapshot unavailable; geographic evidence not loaded.";document.getElementById("diag-snapshot").textContent="Unavailable or invalid";document.getElementById("diag-map").textContent="Not started";document.getElementById("snapshot-meta").textContent="Evidence unavailable — use official resources in Global Access.";for(const id of ["clock","mode","prev","play","next","latest","previous-record","next-record","scrubber","undated","share","host","region","reset","orbit-left","orbit-right","orbit-reset","display-grid","display-labels","display-markers","display-clean","display-default","render-quality","export-view","export-receipt","clinical-search"])document.getElementById(id).disabled=true;throw e}
const regions=[["North America",190,166],["South America",241,277],["Europe",337,156],["Africa",345,239],["Asia",415,165],["Oceania",453,293]];
const catalog=hostCatalog(data),hosts=["All hosts",...catalog.map(h=>h.name)];
const identity=displayIdentity(data);document.title=identity.name+" · Outbreak Atlas";
const $=id=>document.getElementById(id);
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n}
function link(id){const s=data.sources[id],a=el("a",s.name+" ↗");a.href=s.url;return a}
function fill(select,values){values.forEach(v=>{const o=el("option",v);o.value=v;select.append(o)})}
const regionOptions=["All regions","Global",...regions.map(r=>r[0])];
$("disease-name").textContent=identity.name;fill($("host"),hosts);fill($("region"),regionOptions);
$("snapshot-meta").textContent=(data.disease?.subtitle||"One Health observatory")+" · Surveillance snapshot "+data.asOf+" · Library revision "+(data.revision||data.asOf)+" · "+(data.disease?.review||"Review status unspecified");
function renderLibrary(section,target,query=""){const list=$(target);list.replaceChildren();const results=searchResources(data.resources||[],query,section);if(!results.length)list.append(el("p","No matching guidance resources.","muted"));for(const r of results){const card=el("article",undefined,"resource");card.append(el("div",r.category,"kicker"),el("h3",r.title),el("small",r.scope),el("p",r.summary),el("p",r.limitation,"limitation"),el("small",r.review+" · "+(data.sources[r.source].date||"Publication date not recorded")),link(r.source));list.append(card)}}
renderLibrary("Therapeutic Atlas","clinical-library");renderLibrary("Readiness Index","readiness-library");$("clinical-search").addEventListener("input",()=>renderLibrary("Therapeutic Atlas","clinical-library",$("clinical-search").value));
const audit=sourceAudit(data);for(const [n,label] of [[audit.total,"Registered sources"],[audit.checked,"Publisher pages checked"],[audit.unchecked,"Checks not recorded"],[audit.undated,"Publication date unknown"]]){const a=el("div",undefined,"audit-cell");a.append(el("strong",String(n)),el("span",label));$("source-audit").append(a)}
let selectedRecords=[],selectedMetrics=[];
const age=snapshotAge(data.asOf,new Date().toISOString().slice(0,10));$("snapshot-age").textContent=age===null||age<0?"Snapshot date requires review.":age+" calendar day(s) since the curated snapshot date. This is not a measure of disease activity or source freshness.";
$("diag-digest").textContent=digest||"Unavailable in this browser";
const requestedDigest=new URLSearchParams(location.search).get("snapshot");const match=snapshotMatch(requestedDigest,digest);
if(["mismatch","invalid","unavailable"].includes(match)){$("snapshot-warning").hidden=false;$("snapshot-warning").textContent=match==="mismatch"?"This link refers to a different snapshot. Showing the currently packaged dataset; the original evidence selection may not be reproducible.":match==="invalid"?"Invalid snapshot identifier in this link. Showing the current dataset.":"Snapshot identity could not be verified in this browser."}

for(const [id,s] of Object.entries(data.sources)){const a=el("div");a.append(link(id),el("small"," · "+(s.date||"Source date unknown")),el("span",s.checkedOn?s.checkStatus+" · "+s.checkedOn:"Publisher-page check not recorded","source-note"));$("sources-list").append(a)}
const descriptions=Object.fromEntries(catalog.map(h=>[h.name,h.description]));
for(const host of hosts.slice(1)){const a=el("article",undefined,"host"),b=el("button",host);b.addEventListener("click",()=>{$("host").value=host;render();$("globe-title").scrollIntoView({block:"start"})});a.append(b,el("p",descriptions[host]));$("hosts").append(a)}
const ns="http://www.w3.org/2000/svg";for(const [name,x,y] of regions){const g=document.createElementNS(ns,"g");g.classList.add("region");g.setAttribute("tabindex","0");g.setAttribute("role","button");g.setAttribute("aria-label","Filter "+name);g.dataset.region=name;const c=document.createElementNS(ns,"circle");c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r",8);const t=document.createElementNS(ns,"text");t.setAttribute("x",x);t.setAttribute("y",y-14);t.setAttribute("text-anchor","middle");t.textContent=name;g.append(c,t);const select=()=>{$("region").value=name;render()};g.addEventListener("click",select);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select()}});$("nodes").append(g)}
$("diag-snapshot").textContent="Validated metadata · "+data.asOf+" · not independently reviewed";
let display=readDisplay(new URLSearchParams(location.search)),quality=readQuality(new URLSearchParams(location.search));
$("render-quality").value=quality;
const globe=mountGlobe({canvas:$("orbit"),status:$("basemap-status"),fallback:$("schematic"),selectRegion:name=>{$("region").value=name;render()},onCamera:camera=>{$("diag-camera").textContent=camera.lon.toFixed(2)+"° lon · "+camera.lat.toFixed(2)+"° lat";$("share-url").hidden=true},onRender:r=>{$("diag-render").textContent=r.ms.toFixed(2)+" ms · "+r.width+" × "+r.height+" pixels"},onStatus:state=>{$("diag-map").textContent=state==="ready"?"Local geographic asset ready":state==="loading"?"Loading local asset":"Schematic fallback";$("retry-basemap").hidden=state!=="fallback"}});
function applyDisplay(){for(const key of ["grid","labels","markers"]){document.getElementById("display-"+key).checked=display[key]}globe.setDisplay(display);$("schematic").classList.toggle("hide-grid",!display.grid);$("schematic").classList.toggle("hide-region-labels",!display.labels);$("schematic").classList.toggle("hide-region-markers",!display.markers);$("share-url").hidden=true}
for(const key of ["grid","labels","markers"]){document.getElementById("display-"+key).addEventListener("change",e=>{display={...display,[key]:e.target.checked};applyDisplay()})}
$("display-clean").addEventListener("click",()=>{display=displayPreset("clean");applyDisplay()});
$("display-default").addEventListener("click",()=>{display=displayPreset("standard");applyDisplay()});
$("retry-basemap").addEventListener("click",()=>globe.retry());applyDisplay();globe.setQuality(quality);
$("render-quality").addEventListener("change",()=>{quality=$("render-quality").value;globe.setQuality(quality);$("share-url").hidden=true});
$("orbit-left").addEventListener("click",()=>globe.rotate(-30));$("orbit-right").addEventListener("click",()=>globe.rotate(30));$("orbit-reset").addEventListener("click",()=>globe.reset());
let timer=null;
function stop(){if(timer!==null)clearInterval(timer);timer=null;$("play").textContent="Play"}
function clockLabel(n){return $("clock").value==="history"?String(n):isoDay(n)}
function configure(){stop();const clock=$("clock").value,[min,max]=timeBounds(data,clock);$("scrubber").min=min;$("scrubber").max=max;$("scrubber").value=max;$("time-start").textContent=clockLabel(min);$("time-end").textContent=clockLabel(max);$("mode").value=clock==="history"?"period":"cumulative";$("undated").checked=false;render()}
function step(delta){const s=$("scrubber");s.value=Math.min(+s.max,Math.max(+s.min,+s.value+delta));render()}
function render(){
 const clock=$("clock").value,value=+$("scrubber").value,host=$("host").value,region=$("region").value,accumulate=$("mode").value==="cumulative";
 const records=selectRecords(data,{clock,value,accumulate,includeUndated:$("undated").checked});
 const eligible=records.filter(r=>host==="All hosts"||r.host===host),filtered=eligible.filter(r=>region==="All regions"||r.region===region);
 $("selected-date").textContent=clockLabel(value);$("scrubber").setAttribute("aria-valuetext",clockLabel(value));$("prev").disabled=value<=+$("scrubber").min;$("next").disabled=value>=+$("scrubber").max;$("undated").disabled=clock==="history"||value!==dayNumber(data.asOf);
 $("clock-note").textContent=clock==="history"?"Retrospective event years, not a continuous historical census. Empty years mean no milestone loaded. Cumulative markers mean past evidence, not current activity.":"Publication dates, not infection dates. Through-selection mode retains earlier reports, not an active-outbreak estimate. No interpolation. Undated context is separate.";
 selectedRecords=filtered;
 $("export-view").disabled=!filtered.length;
 $("metrics").replaceChildren();
 const visible=host==="All hosts"&&region==="All regions"?selectMetrics(data,clock,value,accumulate):[];
 selectedMetrics=visible;$("export-receipt").disabled=!filtered.length&&!visible.length;
 if(!visible.length){const a=el("article",undefined,"metric");a.append(el("strong","Not available","unavailable"),el("span","No comparable headline totals for this selection; global totals are available in the unfiltered report view."));$("metrics").append(a)}
 for(const m of visible){const a=el("article",undefined,"metric");a.append(el("strong",m.value),el("span",m.label),el("small",m.scope),link(m.source));$("metrics").append(a)}
 $("reports").replaceChildren();$("summary").textContent=filtered.length+" loaded record(s) · "+host+" · "+region+" · "+clockLabel(value)+". Global context records are separate from regional reports.";
 if(!filtered.length)$("reports").append(el("p","No matching records loaded. Surveillance coverage is unknown; consult official sources.","notice"));
 for(const r of filtered){const a=el("article",undefined,"report"),date=clock==="history"?"Event year: "+r.year:"Source date: "+(data.sources[r.source].date||"unknown");a.append(el("div",r.status,"tag"),el("h3",r.title),el("small",r.region+" · "+r.host+" · "+r.scope+" · "+date),el("p",r.text),link(r.source));const p=provenance(r,data.sources[r.source],clock),details=el("details",undefined,"record-provenance"),dl=el("dl");details.append(el("summary","Inspect provenance"));for(const [label,value] of [["Record ID",p.recordId],["Source publication",p.publicationDate||"Not recorded"],["Event year",p.eventYear??"Not assigned"],["Scope",p.scope],["Publisher check",p.publisherCheckDate||"Not recorded"],["Publisher check status",p.publisherCheckStatus],["Scientific review",p.interpretationReview]]){dl.append(el("dt",label),el("dd",String(value??"Not recorded")))}details.append(dl);a.append(details);$("reports").append(a)}
 for(const g of $("nodes").children){g.dataset.state=regionalState(eligible,g.dataset.region);g.setAttribute("aria-pressed",String(region===g.dataset.region))}
 globe.update(Object.fromEntries(regions.map(([name])=>[name,regionalState(eligible,name)])),region);
 $("coverage").replaceChildren();for(const name of hosts.slice(1)){const n=records.filter(r=>r.host===name&&(region==="All regions"||r.region===region)).length,b=el("button");b.setAttribute("aria-pressed",String(host===name));b.append(el("strong",String(n)),el("span",name),el("small",n?"Loaded records":"No records loaded"));b.addEventListener("click",()=>{$("host").value=name;render()});$("coverage").append(b)}
 const bins=coverageBins(data,{clock,host,region}),max=Math.max(1,...bins.map(b=>b.count));
 const periods=bins.map(b=>clock==="history"?b.time:dayNumber(b.time));$("previous-record").disabled=nextEvidencePeriod(periods,value,-1)===value;$("next-record").disabled=nextEvidencePeriod(periods,value,1)===value;
 $("evidence-ribbon").replaceChildren();
 if(!bins.length)$("evidence-ribbon").append(el("p","No dated evidence loaded for this filter.","muted"));
 for(const b of bins){const n=clock==="history"?b.time:dayNumber(b.time),button=el("button");button.setAttribute("aria-pressed",String(value===n));button.setAttribute("aria-label",b.time+": "+b.count+" loaded records");const bar=el("span",undefined,"bar");bar.style.height=(b.count/max*46)+"px";button.append(el("strong",String(b.count)),bar,el("small",String(b.time)));button.addEventListener("click",()=>{stop();$("scrubber").value=n;render();const current=[...$("evidence-ribbon").children].find(x=>x.getAttribute("aria-pressed")==="true");current?.focus()});$("evidence-ribbon").append(button)}
 $("active-sources").replaceChildren();const current=sourceCoverage(data,filtered);
 if(!current.length)$("active-sources").append(el("p","No report sources for the selected view.","muted"));
 for(const s of current){const a=el("div");a.append(link(s.id),el("small"," · "+(s.date||"Undated")+" · "+s.records+" loaded record(s)"));$("active-sources").append(a)}
 $("share-url").hidden=true;
}
$("host").addEventListener("change",render);$("region").addEventListener("change",()=>{globe.focus($("region").value);render()});$("mode").addEventListener("change",render);$("undated").addEventListener("change",render);$("clock").addEventListener("change",configure);$("scrubber").addEventListener("input",()=>{stop();render()});$("prev").addEventListener("click",()=>{stop();step(-1)});$("next").addEventListener("click",()=>{stop();step(1)});$("latest").addEventListener("click",()=>{$("clock").value="reports";configure()});$("play").addEventListener("click",()=>{if(timer!==null){stop();return}const s=$("scrubber");if(+s.value===+s.max){s.value=s.min;render()}$("play").textContent="Pause";timer=setInterval(()=>{step(1);if(+s.value===+s.max)stop()},$("clock").value==="history"?650:250)});$("reset").addEventListener("click",()=>{$("host").selectedIndex=0;$("region").selectedIndex=0;render()});configure();
function jumpRecord(direction){stop();const clock=$("clock").value,periods=coverageBins(data,{clock,host:$("host").value,region:$("region").value}).map(b=>clock==="history"?b.time:dayNumber(b.time));$("scrubber").value=nextEvidencePeriod(periods,+$("scrubber").value,direction);render()}
$("previous-record").addEventListener("click",()=>jumpRecord(-1));$("next-record").addEventListener("click",()=>jumpRecord(1));
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
$("export-view").addEventListener("click",()=>{if(!selectedRecords.length)return;const blob=new Blob([evidenceCSV(selectedRecords,data.sources,$("clock").value)],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="outbreak-atlas-"+clockLabel(+$("scrubber").value)+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
function currentView(){return {clock:$("clock").value,value:+$("scrubber").value,mode:$("mode").value,host:$("host").value,region:$("region").value,includeUndated:$("undated").checked,camera:globe.getCamera(),quality,display:{...display}}}
$("export-receipt").addEventListener("click",()=>{const receipt=buildReceipt({dataset:data,digest,view:currentView(),records:selectedRecords,metrics:selectedMetrics});const url=URL.createObjectURL(new Blob([JSON.stringify(receipt,null,2)+"\n"],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="outbreak-atlas-evidence-"+data.asOf+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
const params=new URLSearchParams(location.search);
if(params.has("clock")){const v=readView(params,{clocks:["history","reports"],hosts,regions:regionOptions,bounds:c=>timeBounds(data,c),defaults:{clock:"reports",host:"All hosts",region:"All regions"}});$("clock").value=v.clock;configure();$("scrubber").value=v.value;$("mode").value=v.mode;$("host").value=v.host;$("region").value=v.region;$("undated").checked=v.includeUndated;globe.focus(v.region);render()}
const restoredCamera=readCamera(params);if(restoredCamera)globe.setCamera(restoredCamera);
$("share").addEventListener("click",()=>{const url=new URL(location.href);const shareParams=writeCamera(writeDisplay(encodeView({clock:$("clock").value,value:+$("scrubber").value,mode:$("mode").value,host:$("host").value,region:$("region").value,includeUndated:$("undated").checked}),display),globe.getCamera(),quality);if(digest)shareParams.set("snapshot",digest);url.search=shareParams.toString();const input=$("share-url");input.value=url.href;input.hidden=false;input.focus();input.select()});
