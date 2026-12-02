import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {normalizeSearch,matchesAuthority} from "../docs/country-directory.mjs";
const d=JSON.parse(readFileSync(new URL("../docs/country-directory.json",import.meta.url),"utf8"));
const p=readFileSync(new URL("../docs/global.html",import.meta.url),"utf8");
assert.equal(new Set(d.entries.map(e=>e.id)).size,d.entries.length);
assert.equal(new Set(d.entries.map(e=>e.code)).size,14);
assert.equal(d.entries.length,17);
for(const e of d.entries){assert.ok(/^[A-Z]{2}$/.test(e.code));assert.ok(e.url.startsWith("https://"));assert.ok(p.includes(e.url.replaceAll("&","&amp;")));assert.ok(e.review.includes("pending"))}
for(const f of d.fallbacks)assert.ok(p.includes(f.url));
assert.equal(normalizeSearch("Saúde"),"saude");
assert.equal(matchesAuthority("Brazil Ministério da Saúde","Human health","brazil saude","Human health"),true);
assert.equal(matchesAuthority("Brazil Ministério da Saúde","Human health","brazil","Animal health"),false);
assert.equal(matchesAuthority("Japan","Human health","missing",""),false);
assert.ok(p.includes('id="authority-controls" hidden'));
assert.ok(p.includes('id="authority-list"'));
console.log("Country directory assertions passed");
