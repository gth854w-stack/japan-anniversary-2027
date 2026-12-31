// Local-only research-history coverage. No provider requests or private reservation data.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');const {root,start,layout,capture}=require('./helpers.cjs');const {scan}=require('./privacy.cjs');
scan();
function candidates(source){return JSON.parse(vm.runInNewContext(source+';JSON.stringify(ryokanCandidates)'));}
const current=candidates(fs.readFileSync(path.join(root,'ryokan-data.js'),'utf8'));
const previous=candidates(execFileSync('git',['show','d3bec1e:ryokan-data.js'],{cwd:root,encoding:'utf8'}));
assert.deepEqual(current.map(item=>[item.id,item.name,item.sources]),previous.map(item=>[item.id,item.name,item.sources]),'Research identities and official sources retained');
assert.equal(current.filter(item=>/Selected hotel/.test(item.status[0])).length,1);
assert.equal(current.find(item=>/Selected hotel/.test(item.status[0])).id,'gora');
(async()=>{const env=await start();try{
 const {context,origin,errors}=env;let count=0;
 for(const width of [320,390,768,1440])for(const lang of ['en','zh']){
  console.log(`Testing ryokan ${width}px ${lang}`);const page=await context.newPage();await page.setViewportSize({width,height:950});
  await page.goto(`${origin}/japan-anniversary-2027/ryokan-comparison.html?lang=${lang}&review=1#main`);
  assert.equal(await page.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
  assert.equal(await page.locator('#ryokan-cards article').count(),4);assert.equal(await page.locator('#overview-body tr').count(),4);
  assert.equal(await page.locator('#ryokan-cards .preferred').count(),1);assert.equal(await page.locator('#gora.preferred').count(),1);
  assert.equal(await page.locator('form,input,select,textarea,iframe').count(),0);
  for(const id of ['mikawaya','yama','matsuzakaya','gora']){
   assert.match(await page.locator('#'+id+' .status').textContent(),id==='gora'?(lang==='en'?/Selected hotel/:/所选酒店/):(lang==='en'?/Historical alternative · unselected/:/历史备选 · 未选/));
   assert.equal(await page.locator('#'+id+' dt').count(),8);
  }
  const text=await page.locator('main').innerText();assert.match(text,/759,000/);assert.match(text,lang==='en'?/STALE and insufficient/:/已失效，不足/);
  assert.match(text,lang==='en'?/No verified replacement total/:/不发布未经核实的替代总额/);
  assert.doesNotMatch(text,/880,946|820,160|Option [AB]|方案[AB]|April 1[0-8]|4月1[0-8]日|Tokyo|东京/);
  assert.match(text,lang==='en'?/confirmation status.*not displayed/:/不披露酒店确认状态/);
  assert.doesNotMatch(await page.locator('#gora .status').textContent(),/book|confirm|预订|确认/i);
  assert.deepEqual(await layout(page),{overflow:false,blank:false});
  for(const a of await page.locator('#ryokan-cards .source a').all()){assert.ok((await a.getAttribute('href')).startsWith('https://'));assert.equal(await a.getAttribute('rel'),'noopener noreferrer');}
  if((width===1440&&lang==='en')||(width===390&&lang==='zh'))await capture(page,`ryokan-${width}-${lang}`);
  const target=lang==='en'?'zh':'en';await page.locator('#lang-'+target).click();assert.equal(new URL(page.url()).searchParams.get('lang'),target);assert.equal(new URL(page.url()).searchParams.get('review'),'1');assert.equal(new URL(page.url()).hash,'#main');
  await page.bringToFront();await page.locator('#copy-template').click();await page.waitForFunction(()=>/copied|已复制/.test(document.getElementById('copy-status').textContent));assert.equal(await page.evaluate(()=>Promise.race([navigator.clipboard.readText(),new Promise((_,reject)=>setTimeout(()=>reject(Error('Clipboard read timeout')),3000))])),await page.locator('#answer-template').innerText());
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('synthetic denied'))}}));await page.locator('#copy-template').click();await page.waitForFunction(()=>/manually|手动/.test(document.getElementById('copy-status').textContent));
  for(const a of await page.locator('a[href*=".html"]').all()){const url=new URL(await a.getAttribute('href'),origin);if(url.origin===origin)assert.equal(url.searchParams.get('lang'),target);}
  await page.locator('.intro .back').click();assert.equal(await page.locator('html').getAttribute('lang'),target==='zh'?'zh-CN':'en');assert.equal(await page.locator('.day').count(),9);assert.equal(await page.locator('.pick').count(),0);
  await page.locator('.experience-card a[href^="ryokan-comparison.html"]').click();assert.equal(new URL(page.url()).searchParams.get('lang'),target);
  await page.goto(`${origin}/ryokan-comparison.html?lang=${lang}`);await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.className),'skip');await page.keyboard.press('Enter');await page.waitForURL(url=>url.hash==='#main');assert.equal(new URL(page.url()).hash,'#main');
  for(const a of await page.locator('a[href^="#"]').all())assert.equal(await page.locator(await a.getAttribute('href')).count(),1);
  assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);await page.close();count++;
 }
 assert.deepEqual(errors,[]);console.log(JSON.stringify({ryokanConfigurations:count,selection:'Gōra Kadan; others historical/unselected',clipboard:'success and failure paths passed',navigation:'language, query, hash, keyboard passed',jsErrors:errors,external:'blocked'},null,2));
 }finally{await env.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
