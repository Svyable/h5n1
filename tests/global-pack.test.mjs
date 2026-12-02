import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../docs/"+p,import.meta.url),"utf8");
const locales=JSON.parse(read("navigation-locales.json")),country=JSON.parse(read("country-directory.json")),global=JSON.parse(read("global-directory.json")),lang=read("languages.html"),pack=read("resource-pack.html"),page=read("global.html");
assert.deepEqual(locales.map(l=>l.code).sort(),["ar","en","es","fr","ru","zh"]);
assert.equal(locales.find(l=>l.code==="ar").direction,"rtl");
for(const l of locales){assert.ok(lang.includes('lang="'+l.code+'" dir="'+l.direction+'"'));assert.ok(lang.includes(l.officialURL))}
assert.ok(!/<script\b/i.test(lang));assert.ok(!/<script\b/i.test(pack));assert.ok(!/<link\b/i.test(pack));
for(const u of [...country.entries.map(r=>r.url),...country.fallbacks.map(r=>r.url),...global.languages.map(r=>r.url),...global.regions.map(r=>r.url),...global.resources.map(r=>r.url)])assert.ok(pack.includes(u.replaceAll("&","&amp;")));
assert.ok(page.includes('href="./languages.html"'));assert.ok(page.includes('href="./resource-pack.html" download'));
console.log("Multilingual and offline directory assertions passed");
