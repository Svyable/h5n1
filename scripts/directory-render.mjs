// Deterministic static directory rendering from public-resource metadata.
export const escapeHTML=v=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const link=(url,label,extra="")=>'<a href="'+escapeHTML(url)+'"'+extra+'>'+escapeHTML(label)+'</a>';
const list=rows=>"<ul>"+rows.map(r=>"<li>"+link(r.url,r.title)+(r.publisher?" — "+escapeHTML(r.publisher):"")+"</li>").join("")+"</ul>";
const iso=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
// Require an HTTPS public hostname-shaped URL. This is syntax validation, not an uptime or ownership check.
const https=s=>typeof s==="string"&&/^https:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?\.[a-z]{2,}(?:[/?#][^\s]*)?$/i.test(s);
export function validateDirectories(country,global,locales){
 const errors=[],seen=new Set();
 if(!iso(country.checkedOn)||!iso(global.checkedOn))errors.push("Invalid directory date");
 for(const e of country.entries){
  if(!e.id||seen.has(e.id))errors.push("Duplicate or missing entry ID: "+e.id);seen.add(e.id);
  for(const key of ["place","publisher","title","review"])if(typeof e[key]!=="string"||!e[key].trim())errors.push("Missing "+key+": "+e.id);
  if(!/^[A-Z]{2}$/.test(e.code)||!/^[a-z]{2,3}(?:-[A-Za-z0-9]+)*$/.test(e.language))errors.push("Invalid code: "+e.id);
  if(!["Human health","Animal health","Professional guidance"].includes(e.category))errors.push("Invalid category: "+e.id);
  if(!https(e.url)||!iso(e.checkedOn)||e.checkedOn>country.checkedOn)errors.push("Invalid URL or review date: "+e.id);
 }
 for(const row of [...country.fallbacks,...global.resources,...global.regions,...global.languages])if(!https(row.url))errors.push("Invalid directory URL");
 for(const row of global.regions)if(!https(row.resourceURL))errors.push("Invalid regional resource URL");
 const codes=locales.map(x=>x.code);
 if(new Set(codes).size!==codes.length||codes.length!==global.languages.length)errors.push("Language coverage mismatch");
 for(const l of locales){
  const source=global.languages.find(x=>x.code===l.code);
  if(!source||source.url!==l.officialURL||source.direction!==l.direction||!["ltr","rtl"].includes(l.direction)||!/^[a-z]{2,3}$/.test(l.code))errors.push("Invalid locale: "+l.code);
  for(const key of ["name","official","authorities","returnAtlas","download"])if(typeof l[key]!=="string"||!l[key].trim())errors.push("Missing locale label: "+l.code+" "+key);
 }
 return errors;
}
export function authorityCards(country){
 return country.entries.map(r=>'<article class="authority" data-category="'+escapeHTML(r.category)+'"><p class="eyebrow">'+escapeHTML(r.place)+' · '+escapeHTML(r.category)+'</p><h3>'+escapeHTML(r.publisher)+'</h3><p>'+link(r.url,r.title+" ↗",' lang="'+r.language+'" hreflang="'+r.language+'"')+'</p><small>Resource language: '+r.language.toUpperCase()+' · Located '+r.checkedOn+'</small></article>').join("");
}
export function localeCards(locales){
 return locales.map(l=>'<article lang="'+l.code+'" dir="'+l.direction+'"><h2>'+escapeHTML(l.name)+'</h2><p>'+link(l.officialURL,l.official+" ↗",' hreflang="'+l.code+'"')+'</p><p>'+link("./global.html#countries",l.authorities+" (EN)")+'</p><p>'+link("./index.html",l.returnAtlas+" (EN)")+'</p><p>'+link("./resource-pack.html",l.download+" (EN)")+'</p></article>').join("");
}
export function packBody(country,global){
 const places=[...new Set(country.entries.map(x=>x.place))];
 return "<h2>Official information by language</h2>"+list(global.languages.map(x=>({title:x.name,url:x.url})))+"<h2>Worldwide directories</h2>"+list(country.fallbacks)+"<h2>Regional offices</h2>"+list(global.regions.map(x=>({title:x.name,url:x.url})))+"<h2>International public-health resources</h2>"+list(global.resources.map(x=>({title:x.title,url:x.url,publisher:x.organization})))+"<h2>Selected national and territorial resources</h2>"+places.map(place=>"<h3>"+escapeHTML(place)+"</h3>"+list(country.entries.filter(x=>x.place===place).map(x=>({...x,title:x.title+" ["+x.language.toUpperCase()+"]"})))).join("");
}
export function replaceBlock(html,name,body){
 const open="<!-- BEGIN GENERATED: "+name+" -->",close="<!-- END GENERATED: "+name+" -->";
 const start=html.indexOf(open),end=html.indexOf(close);
 if(start<0||end<start||html.indexOf(open,start+open.length)>=0||html.indexOf(close,end+close.length)>=0)throw Error("Expected exactly one generated block: "+name);
 return html.slice(0,start+open.length)+body+html.slice(end);
}
export function globalBlocks(country,global){
 return {
 "language-links":global.languages.map(x=>link(x.url,x.name+" ↗",' lang="'+escapeHTML(x.code)+'" dir="'+escapeHTML(x.direction)+'" hreflang="'+escapeHTML(x.code)+'"')).join(""),
 "region-cards":global.regions.map(x=>"<article><h3>"+escapeHTML(x.name)+"</h3><p>"+link(x.url,"Regional health office ↗")+"</p><p>"+link(x.resourceURL,x.resource+" ↗")+"</p></article>").join(""),
 "fallback-cards":country.fallbacks.map(x=>"<article><h3>"+link(x.url,x.title+" ↗")+"</h3><p>Use the publisher's international directory to find additional authorities.</p></article>").join(""),
 "institution-cards":global.resources.map(x=>'<article><p class="eyebrow">'+escapeHTML(x.organization)+"</p><h3>"+link(x.url,x.title+" ↗")+"</h3></article>").join("")
 };
}
export function generateDirectoryPages(files,country,global,locales){
 const errors=validateDirectories(country,global,locales);
 if(errors.length)throw Error(errors.join("; "));
 const stats=country.entries.length+" direct resources · "+new Set(country.entries.map(e=>e.code)).size+" countries and territories · "+locales.length+" navigation languages";
 let main=replaceBlock(replaceBlock(files["global.html"],"authority-cards",authorityCards(country)),"directory-stats",escapeHTML(stats));
 for(const [name,body] of Object.entries(globalBlocks(country,global)))main=replaceBlock(main,name,body);
 return {
 "global.html":main,
 "languages.html":replaceBlock(files["languages.html"],"locale-cards",localeCards(locales)),
 "resource-pack.html":replaceBlock(replaceBlock(files["resource-pack.html"],"pack-body",packBody(country,global)),"pack-dates",escapeHTML("Directory snapshot: national entries located by "+country.checkedOn+"; global directory dated "+global.checkedOn+"."))
 };
}
