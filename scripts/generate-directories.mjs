import {readFile,writeFile} from "node:fs/promises";
import {generateDirectoryPages} from "./directory-render.mjs";
const read=async path=>readFile(new URL("../docs/"+path,import.meta.url),"utf8");
const names=["global.html","languages.html","resource-pack.html"];
const files=Object.fromEntries(await Promise.all(names.map(async n=>[n,await read(n)])));
const [country,global,locales]=await Promise.all(["country-directory.json","global-directory.json","navigation-locales.json"].map(async n=>JSON.parse(await read(n))));
const generated=generateDirectoryPages(files,country,global,locales);
const changes=names.filter(n=>generated[n]!==files[n]);
if(process.argv.includes("--check")){
 if(changes.length){console.error("Stale generated pages:",changes.join(", "));process.exitCode=1}
 else console.log("Directory pages match source metadata");
}else{
 for(const n of changes)await writeFile(new URL("../docs/"+n,import.meta.url),generated[n]);
 console.log("Updated",changes.length,"directory pages");
}
