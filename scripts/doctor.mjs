// Local-only release preflight. No external requests, no medical or surveillance validation.
import {readFileSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
import {validateSnapshot} from "../docs/ledger.mjs";
import {validateBasemap} from "../docs/basemap.mjs";
const root=new URL("../docs/",import.meta.url),strict=process.argv.includes("--require-map");
const read=name=>readFileSync(new URL(name,root),"utf8");
const failures=[];
function check(name,fn){try{fn();console.log("PASS "+name)}catch(e){failures.push(name+": "+e.message);console.error("FAIL "+name+": "+e.message)}}
const required=["index.html","app.mjs","atlas.css","snapshot.json","globe.mjs","basemap.mjs","display-runtime.mjs","camera.mjs","timefield.mjs","ledger.mjs","evidence-receipt.mjs","view-state.mjs","presentation.mjs","global.html","global.css","global-directory.json","country-directory.json","country-directory.mjs","navigation-locales.json","languages.html","resource-pack.html"];
for(const name of required)check("File "+name,()=>{if(!existsSync(new URL(name,root)))throw Error("missing")});
check("Snapshot metadata",()=>{const errors=validateSnapshot(JSON.parse(read("snapshot.json")));if(errors.length)throw Error(errors.join("; "))});
check("Interface DOM references",()=>{const ids=[...read("index.html").matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);if(new Set(ids).size!==ids.length)throw Error("duplicate DOM IDs");for(const m of read("app.mjs").matchAll(/\$\("([^"]+)"\)/g))if(!ids.includes(m[1]))throw Error("missing ID "+m[1])});
check("Standalone pack",()=>{const pack=read("resource-pack.html");if(/<script\b|<link\b/i.test(pack))throw Error("external script or stylesheet dependency")});
const map=new URL("assets/land-110m.json",root),manifest=new URL("assets/basemap-info.json",root);
if(existsSync(map)||existsSync(manifest)||strict){check("Geographic asset and manifest",()=>{const bytes=readFileSync(map),info=JSON.parse(readFileSync(manifest,"utf8"));if(!validateBasemap(JSON.parse(bytes.toString("utf8"))))throw Error("invalid geographic topology");if(bytes.length!==info.bytes||createHash("sha256").update(bytes).digest("hex")!==info.sha256)throw Error("asset hash or size mismatch");if(!info.licenseURL||!info.source)throw Error("missing attribution")})}else console.log("WARN Basemap not staged; schematic fallback available. Run node scripts/stage-basemap.mjs before release.");
console.log(failures.length?failures.length+" preflight failure(s)":"Preflight passed (software/metadata only; not clinical or scientific validation)");
if(failures.length)process.exitCode=1;
