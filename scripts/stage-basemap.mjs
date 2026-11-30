// Stage a pinned, public-domain geographic asset for the static release.
import {mkdir,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {validateBasemap} from "../docs/basemap.mjs";
const source="https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json";
const response=await fetch(source,{signal:AbortSignal.timeout(30000)});
if(!response.ok)throw new Error("Geographic asset HTTP "+response.status);
const bytes=Buffer.from(await response.arrayBuffer());
if(bytes.length>2_000_000)throw new Error("Unexpected geographic asset size");
const t=JSON.parse(bytes.toString("utf8"));
if(!validateBasemap(t))throw new Error("Invalid Natural Earth topology");
const dir=new URL("../docs/assets/",import.meta.url);
await mkdir(dir,{recursive:true});
await writeFile(new URL("land-110m.json",dir),bytes);
await writeFile(new URL("basemap-info.json",dir),JSON.stringify({source,package:"world-atlas@2.0.2",data:"Natural Earth 1:110m land",license:"Natural Earth public domain",licenseURL:"https://www.naturalearthdata.com/about/terms-of-use/",sha256:createHash("sha256").update(bytes).digest("hex"),bytes:bytes.length},null,2)+"\n");
console.log("Prepared geographic asset",bytes.length,"bytes");
