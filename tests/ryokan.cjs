// Local-only browser coverage; no provider requests or submitted answers.
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const http=require('node:http');const vm=require('node:vm');
const {execFileSync}=require('node:child_process');const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const current=fs.readFileSync(path.join(root,'index.html'),'utf8');
const baseline=execFileSync('git',['show','87abade:index.html'],{cwd:root,encoding:'utf8'});
// Full data equality protects both itineraries, every budget input, FX and selected experiences.
function data(html){const script=html.match(/<script>([\s\S]*?)<\/script>/)[1].split("document.getElementById('lang-en').addEventListener")[0];return JSON.parse(vm.runInNewContext(script+';JSON.stringify({S,COST_INPUTS,COSTS,FX,dest,exps,photos,sourceURLs})',{URLSearchParams,window:{location:{search:''}}}));}
assert.deepEqual(data(current),data(baseline),'Trip data must be unchanged from approved budget');
for(const file of ['experiences.html','experiences.css','experiences.js','sushi-classes.html','sushi-classes.js','docs/BUDGET.md'])assert.equal(fs.readFileSync(path.join(root,file),'utf8'),execFileSync('git',['show',`87abade:${file}`],{cwd:root,encoding:'utf8'}),file+' preserved');
const server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname;const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}fs.readFile(file,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':({'.html':'text/html','.js':'text/javascript','.css':'text/css'})[path.extname(file)]||'text/plain'});res.end(e?'Not found':b)});});
(async()=>{let browser;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 const systemChrome=['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(file=>fs.existsSync(file));
 browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||systemChrome});
 const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']});
 await context.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
 let count=0;
 for(const width of [320,390,768,1440])for(const lang of ['en','zh']){
  const page=await context.newPage();await page.setViewportSize({width,height:950});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(`${origin}/ryokan-comparison.html?lang=${lang}&review=1#main`);
  assert.equal(await page.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
  assert.equal(await page.locator('#ryokan-cards article').count(),4);
  assert.equal(await page.locator('#overview-body tr').count(),4);
  assert.equal(await page.locator('form,input,select,textarea').count(),0);
  for(const id of ['mikawaya','yama','matsuzakaya','gora']){
   const text=await page.locator('#'+id).innerText();assert.match(text,lang==='en'?/unselected \/ unreserved/:/未选定／未预订/);
   assert.equal(await page.locator('#'+id+' dt').count(),8);
  }
  assert.match(await page.locator('#yama').innerText(),lang==='en'?/large enough for two/:/足够两位/);
  assert.match(await page.locator('#gora').innerText(),lang==='en'?/Not verified in the current FAQ/:/现行常见问题/);
  assert.match(await page.locator('main').innerText(),/880,946/);assert.match(await page.locator('main').innerText(),/820,160/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No page overflow');
  for(const a of await page.locator('#ryokan-cards a').all()){assert.ok((await a.getAttribute('href')).startsWith('https://'));assert.equal(await a.getAttribute('rel'),'noopener noreferrer')}
  const target=lang==='en'?'zh':'en';await page.locator('#lang-'+target).click();assert.equal(new URL(page.url()).searchParams.get('lang'),target);assert.equal(new URL(page.url()).searchParams.get('review'),'1');assert.equal(new URL(page.url()).hash,'#main');
  await page.locator('#copy-template').click();assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),await page.locator('#answer-template').innerText());
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('denied'))}}));await page.locator('#copy-template').click();await page.waitForFunction(()=>/manually|手动/.test(document.getElementById('copy-status').textContent));
  for(const a of await page.locator('a[href*=".html"]').all()){const url=new URL(await a.getAttribute('href'),origin);if(url.origin===origin)assert.equal(url.searchParams.get('lang'),target);}
  await page.locator('.intro .back').click();assert.equal(await page.locator('html').getAttribute('lang'),target==='zh'?'zh-CN':'en');
  await page.locator('[data-t=navRyokanCompare]').click();assert.equal(new URL(page.url()).searchParams.get('lang'),target);
  // Keyboard skip link and all fragment targets remain usable after rendering.
  await page.goto(`${origin}/ryokan-comparison.html?lang=${lang}`);await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.className),'skip');await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#main');
  for(const a of await page.locator('a[href^="#"]').all())assert.equal(await page.locator(await a.getAttribute('href')).count(),1);
  assert.deepEqual(errors,[]);if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`ryokan-${width}-${lang}.png`),fullPage:true});}
  assert.equal(await page.evaluate(()=>localStorage.length),0);await page.close();count++;
 }
 // Unit-test copy rejection above and real clipboard success; budget illustration arithmetic independent of display.
 assert.equal(690000-160000+270860+Math.round((690000-160000+270860)*.1),880946);
 assert.equal(690000-160000+215600+Math.round((690000-160000+215600)*.1),820160);
 console.log(`Passed ${count} bilingual/mobile comparisons, locale round trips, keyboard, clipboard success/fallback and full approved-trip data regression.`);
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
