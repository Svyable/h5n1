import {chromium} from "playwright";
import assert from "node:assert/strict";
const base=process.env.ATLAS_TEST_URL||"http://127.0.0.1:8765/";
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},acceptDownloads:true});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 // Non-biological geography fixture: exercise loading without an external CDN.
 await page.route("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json",route=>route.fulfill({contentType:"application/json",body:JSON.stringify({transform:{scale:[1,1],translate:[0,0]},arcs:[[[0,0],[10,0],[0,10],[-10,0],[0,-10]]]})}));
 await page.goto(base);
 await page.locator("#selected-date").filter({hasText:/\d{4}/}).waitFor();
 await page.locator("#orbit").waitFor({state:"visible"});
 await page.selectOption("#clock","history");
 await page.locator("#evidence-ribbon button").first().click();
 assert.match(await page.locator("#selected-date").innerText(),/\d{4}/);
 const date=await page.locator("#selected-date").innerText();
 await page.click("#share");
 const url=await page.locator("#share-url").inputValue();
 await page.goto(url);
 await page.locator("#selected-date").filter({hasText:date}).waitFor();
 assert.equal(await page.locator("#selected-date").innerText(),date);
 assert.ok(await page.locator("#clinical-library article").count()>0);
 await page.fill("#clinical-search","impossible string");assert.equal(await page.locator("#clinical-library article").count(),0);
 await page.fill("#clinical-search","");assert.ok(await page.locator("#clinical-library article").count()>0);
 assert.equal(await page.locator("#source-audit .audit-cell").count(),4);
 await page.selectOption("#clock","history");await page.locator("#evidence-ribbon button").first().click();
 await page.click("#next-record");assert.equal(await page.locator("#selected-date").innerText(),"2003");
 const download=page.waitForEvent("download");await page.click("#export-view");assert.match((await download).suggestedFilename(),/\.csv$/);
 await page.setViewportSize({width:390,height:844});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),"Mobile page overflows viewport");
 assert.deepEqual(errors,[]);
 // Explicitly test geographic fallback rather than assuming network access.
 await page.unroute("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json");
 await page.route("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json",route=>route.abort());
 await page.reload();
 await page.locator("#basemap-status").filter({hasText:"unavailable"}).waitFor();
 await page.locator("#schematic").waitFor({state:"visible"});
 console.log("Browser smoke checks passed");
}finally{await browser.close()}
