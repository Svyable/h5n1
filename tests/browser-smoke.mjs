import {chromium} from "playwright";
import assert from "node:assert/strict";
const base=process.env.ATLAS_TEST_URL||"http://127.0.0.1:8765/";
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},acceptDownloads:true});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 // Non-biological geography fixture: exercise loading without an external CDN.
 await page.route("**/assets/land-110m.json",route=>route.fulfill({contentType:"application/json",body:JSON.stringify({type:'Topology',transform:{scale:[1,1],translate:[0,0]},arcs:[[[0,0],[10,0],[0,10],[-10,0],[0,-10]]]})}));
 await page.goto(base);
 await page.locator("#selected-date").filter({hasText:/\d{4}/}).waitFor();
 await page.locator("#orbit").waitFor({state:"visible"});
 await page.click("#display-clean");assert.equal(await page.locator("#display-grid").isChecked(),false);assert.equal(await page.locator("#display-labels").isChecked(),false);
 await page.selectOption("#clock","history");
 await page.locator("#evidence-ribbon button").first().click();
 assert.match(await page.locator("#selected-date").innerText(),/\d{4}/);
 const date=await page.locator("#selected-date").innerText();
 await page.click("#orbit-right");await page.selectOption("#render-quality","high");
 await page.click("#share");
 const url=await page.locator("#share-url").inputValue();assert.match(new URL(url).searchParams.get("snapshot"),/^[0-9a-f]{64}$/);assert.equal(new URL(url).searchParams.get("lon"),"40");assert.equal(new URL(url).searchParams.get("quality"),"high");
 // Share links serialize the destination even during an animated orbit.
 await page.goto(url);
 await page.locator("#selected-date").filter({hasText:date}).waitFor();
 assert.equal(await page.locator("#selected-date").innerText(),date);
 assert.equal(await page.locator("#display-grid").isChecked(),false);
 assert.equal(await page.locator("#render-quality").inputValue(),"high");await page.locator(".diagnostics summary").click();assert.match(await page.locator("#diag-camera").innerText(),/40\.00/);await page.locator(".diagnostics summary").click();
 // Reduced-motion orbit snaps to its destination and retains share semantics.
 await page.emulateMedia({reducedMotion:"reduce"});await page.click("#orbit-left");await page.click("#share");assert.equal(new URL(await page.locator("#share-url").inputValue()).searchParams.get("lon"),"10");await page.emulateMedia({reducedMotion:"no-preference"});
 assert.ok(await page.locator("#clinical-library article").count()>0);
 await page.fill("#clinical-search","impossible string");assert.equal(await page.locator("#clinical-library article").count(),0);
 await page.fill("#clinical-search","");assert.ok(await page.locator("#clinical-library article").count()>0);
 assert.equal(await page.locator("#source-audit .audit-cell").count(),4);
 await page.selectOption("#clock","history");await page.locator("#evidence-ribbon button").first().click();
 await page.click("#next-record");assert.equal(await page.locator("#selected-date").innerText(),"2003");
 await page.locator(".record-provenance summary").first().click();assert.match(await page.locator(".record-provenance").first().innerText(),/Independent scientific review not established/);
 const receiptDownload=page.waitForEvent("download");await page.click("#export-receipt");assert.match((await receiptDownload).suggestedFilename(),/\.json$/);
 const mismatch=new URL(page.url());mismatch.searchParams.set("snapshot","0".repeat(64));await page.goto(mismatch.href);await page.locator("#snapshot-warning").filter({hasText:"different snapshot"}).waitFor();
 const download=page.waitForEvent("download");await page.click("#export-view");assert.match((await download).suggestedFilename(),/\.csv$/);
 await page.setViewportSize({width:390,height:844});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),"Mobile page overflows viewport");
 assert.deepEqual(errors,[]);
 // Explicitly test geographic fallback rather than assuming network access.
 await page.unroute("**/assets/land-110m.json");
 await page.route("**/assets/land-110m.json",route=>route.abort());
 await page.reload();
 await page.locator("#basemap-status").filter({hasText:"unavailable"}).waitFor();
 await page.locator("#schematic").waitFor({state:"visible"});
 await page.unroute("**/assets/land-110m.json");
 await page.route("**/assets/land-110m.json",route=>route.fulfill({contentType:"application/json",body:JSON.stringify({type:"Topology",transform:{scale:[1,1],translate:[0,0]},arcs:[[[0,0],[10,0],[0,10]]]})}));
 await page.click("#retry-basemap");await page.locator("#orbit").waitFor({state:"visible"});
 await page.locator(".diagnostics summary").click();
 assert.equal(await page.locator("#diag-map").innerText(),"Local geographic asset ready");
 assert.deepEqual(errors,[]);
 await page.goto(new URL("global.html",base).href);
 await page.locator("#authority-controls").waitFor({state:"visible"});
 await page.fill("#authority-query","Brazil");assert.ok(await page.locator(".authority:visible").count()>0);
 await page.fill("#authority-query","zzzz-no-match");assert.equal(await page.locator(".authority:visible").count(),0);
 await page.click("#authority-reset");assert.ok(await page.locator(".authority:visible").count()>0);
 assert.deepEqual(errors,[]);
 // Snapshot failure must be honest and leave independent public guidance reachable.
 const degraded=await browser.newPage({javaScriptEnabled:true});
 await degraded.route("**/snapshot.json",route=>route.abort());
 await degraded.goto(base);
 await degraded.locator("#reports").filter({hasText:"Evidence unavailable"}).waitFor();
 await degraded.locator(".diagnostics summary").click();
 assert.equal(await degraded.locator("#diag-snapshot").innerText(),"Unavailable or invalid");
 assert.equal(await degraded.locator("#diag-map").innerText(),"Not started");
 await degraded.locator('nav a[href="./global.html"]').click();
 await degraded.locator("#authority-list").waitFor();
 await degraded.close();
 const nojs=await browser.newPage({javaScriptEnabled:false});
 await nojs.goto(new URL("global.html",base).href);
 assert.ok(await nojs.locator(".authority:visible").count()>0);
 assert.equal(await nojs.locator("#authority-controls").isVisible(),false);
 await nojs.close();
 console.log("Browser smoke checks passed");
}finally{await browser.close()}
