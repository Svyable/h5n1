// Reproducible browser measurement using non-biological synthetic geography.
import {chromium} from "playwright";
import {writeFile,mkdir} from "node:fs/promises";
const browser=await chromium.launch({headless:true});
const base=process.env.ATLAS_TEST_URL||"http://127.0.0.1:8765/";
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},deviceScaleFactor:1});
 const fixture={type:"Topology",transform:{scale:[1,1],translate:[0,0]},arcs:[[[0,0],[10,0],[0,10],[-10,0],[0,-10]]]};
 await page.route("**/assets/land-110m.json",r=>r.fulfill({contentType:"application/json",body:JSON.stringify(fixture)}));
 const samples=[];
 for(let i=0;i<3;i++){
  const start=Date.now();await page.goto(base);await page.locator("#orbit").waitFor({state:"visible"});samples.push(Date.now()-start);
 }
 const draws={};await page.locator(".diagnostics summary").click();
 for(const quality of ["low","auto","high"]){
  await page.selectOption("#render-quality",quality);const measurements=[];
  for(let i=0;i<5;i++){
   await page.click("#orbit-right");await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   measurements.push(await page.locator("#diag-render").innerText());
  }
  draws[quality]=measurements;
 }
 const report={scope:"Headless Chromium; synthetic geography fixture; not representative of full-map or physical GPU performance",viewport:[1280,900],deviceScaleFactor:1,browser:browser.version(),startupToVisibleMs:samples,canvasDrawLabels:draws};
 await mkdir("artifacts",{recursive:true});await writeFile("artifacts/browser-performance.json",JSON.stringify(report,null,2)+"\n");console.log(JSON.stringify(report,null,2));
}finally{await browser.close()}
