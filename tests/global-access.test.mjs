import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const d=JSON.parse(readFileSync(new URL("../docs/global-directory.json",import.meta.url),"utf8"));
const page=readFileSync(new URL("../docs/global.html",import.meta.url),"utf8");
const main=readFileSync(new URL("../docs/index.html",import.meta.url),"utf8");
assert.equal(d.regions.length,6);
assert.equal(new Set(d.regions.map(r=>r.name)).size,6);
assert.deepEqual(d.languages.map(l=>l.code).sort(),["ar","en","es","fr","ru","zh"]);
assert.equal(d.languages.find(l=>l.code==="ar").direction,"rtl");
for(const url of [...d.regions.flatMap(r=>[r.url,r.resourceURL]),...d.languages.map(l=>l.url),...d.resources.map(r=>r.url)]){assert.ok(url.startsWith("https://"));assert.ok(page.includes(url.replaceAll("&","&amp;")))}
assert.ok(page.includes('id="authority-controls" hidden'),"Optional filters must start hidden without JS");
assert.ok(page.includes('id="authority-list"'),"Direct links must be present in static HTML");
assert.ok(main.includes('href="./global.html"'));
assert.ok(page.includes('href="./global-directory.json"'));
console.log("Global Access directory checks passed");
