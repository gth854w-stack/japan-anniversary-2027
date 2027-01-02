const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');const {root,start,layout,capture}=require('./helpers.cjs');const {scan}=require('./privacy.cjs');
const privacyFiles=scan();
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const data=JSON.parse(vm.runInNewContext(script.split('const numberFormatter')[0]+';JSON.stringify({S,FX,BUDGET_REFERENCE,dest,exps,photos,sourceURLs})',{URLSearchParams,window:{location:{search:''}}}));
const taskSource=fs.readFileSync(path.join(root,'trip-status.js'),'utf8');
const taskGroups=JSON.parse(vm.runInNewContext(taskSource.split('function renderTripTaskStatus')[0]+';JSON.stringify(TRIP_TASK_GROUPS)'));
assert.deepEqual(taskGroups.map(g=>g.items.length),[11,12,15]);
assert.deepEqual(taskGroups.map(g=>g.items.filter(x=>x.done).map(x=>x.ref)),[['B03','B04'],[],[]]);
assert.deepEqual(taskGroups.flatMap(g=>g.items.map(i=>i.ref)),['B01','B02','B03','B04','B05','B06','B07','B08','B09','B10','B11',...Array.from({length:12},(_,i)=>'T'+String(i+1).padStart(2,'0')),...Array.from({length:15},(_,i)=>'P'+String(i+1).padStart(2,'0'))]);
assert.ok(taskGroups.every(g=>g.items.every(i=>typeof i.en==='string'&&typeof i.zh==='string')));
assert.equal(data.dest.length,2);assert.equal(data.exps.length,12);
assert.equal(data.exps.find(e=>e.id===13).link,'https://odakyu-global.com/passes/romancecar/');
assert.ok(data.photos.romancecar.includes('odakyu.jp/'));
for(const locale of ['en','zh'])assert.ok(data.S[locale].exp13D.includes(locale==='en'?'March 27':'3月27日'));
assert.deepEqual(data.exps.filter(x=>x.options).map(x=>x.id),[4,5,6,12,9]);
assert.equal(data.BUDGET_REFERENCE.kyotoPaidUSD,2655.19);assert.equal(data.BUDGET_REFERENCE.kyotoQuotedJPY,407862);assert.equal(data.BUDGET_REFERENCE.goraQuoteJPY,416000);
assert.equal(data.BUDGET_REFERENCE.suirenForTwo,48400);

assert.deepEqual(data.FX,{JPY:1,USD:1.0801/173.95,CNY:7.2049/173.95},'Historical FX retained, no settlement rate inferred');
assert.doesNotMatch(script,/choosePlan|COST_INPUTS|const COSTS|dayB|bOnly|Tokyo|东京/);
const expectedDates=['APR 19','APR 20','APR 21','APR 22','APR 23','APR 24','APR 25','APR 26','APR 27'];
const expectedDays=['MON','TUE','WED','THU','FRI','SAT','SUN','MON','TUE'];
for(const lang of ['en','zh']){
 assert.equal(data.S[lang].days.length,9);assert.equal(data.S[lang].sourceNames.length,data.sourceURLs.length);
 assert.equal(data.S[lang].dayB,undefined);assert.equal(data.S[lang].planB,undefined);
 const expected=lang==='en'?expectedDates:Array.from({length:9},(_,i)=>`4月${19+i}日`);
 assert.deepEqual(data.S[lang].days.map(day=>day[0]),expected);
 assert.deepEqual(data.S[lang].days.map(day=>day[1]),lang==='en'?expectedDays:['周一','周二','周三','周四','周五','周六','周日','周一','周二']);
}
for(let i=0;i<9;i++)assert.equal(new Date(Date.UTC(2027,3,19+i)).getUTCDay(),(1+i)%7);
assert.equal((Date.UTC(2027,3,25)-Date.UTC(2027,3,19))/86400000,6);
assert.equal((Date.UTC(2027,3,27)-Date.UTC(2027,3,25))/86400000,2);
// The six candidate identities/provenance remain; a date replan is not a new class selection.
function sushi(source){return JSON.parse(vm.runInNewContext(source.split('let language =')[0]+';JSON.stringify(sushiCandidates)'));}
const previous=sushi(execFileSync('git',['show','d3bec1e:sushi-classes.js'],{cwd:root,encoding:'utf8'}));const current=sushi(fs.readFileSync(path.join(root,'sushi-classes.js'),'utf8'));
assert.deepEqual(current.map(item=>[item.code,item.id,item.name,item.sources]),previous.map(item=>[item.code,item.id,item.name,item.sources]));
assert.deepEqual(current.filter(item=>item.preferred).map(item=>item.code),['D']);
(async()=>{const env=await start();try{
 const {context,origin,errors}=env;const page=await context.newPage();let itinerary=0,comparisons=0,navigation=0;
 await page.goto(origin+'/index.html');assert.equal(await page.locator('#cur-usd').getAttribute('aria-pressed'),'true');
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:950});
  for(const lang of ['en','zh'])for(const currency of ['usd','jpy','cny']){
   await page.locator('#lang-'+lang).click();await page.locator('#cur-'+currency).click();
   assert.equal(await page.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
   assert.equal(await page.locator('#cur-'+currency).getAttribute('aria-pressed'),'true');
   assert.equal(await page.locator('#tripSummary').count(),1);assert.equal(await page.locator('#compareGrid,.pick,[onclick*="choosePlan"]').count(),0);
   assert.equal(await page.evaluate(()=>typeof choosePlan),'undefined');assert.equal(await page.locator('.day').count(),9);
   assert.equal(await page.locator('.destination-card').count(),2);assert.equal(await page.locator('.experience-card').count(),12);
   const romance=page.locator('.experience-card').filter({hasText:lang==='en'?'Odakyu Romancecar GSE':'小田急浪漫特快 GSE'});
   assert.equal(await romance.count(),1);
   assert.equal(await romance.locator('a').getAttribute('href'),'https://odakyu-global.com/passes/romancecar/');
   assert.ok((await romance.textContent()).includes(lang==='en'?'after flights':'确认航班后'));
   assert.ok((await romance.textContent()).includes(lang==='en'?'March 27':'3月27日'));
   assert.equal(await page.locator('#checklists .checklist-pane').count(),3);
   assert.equal(await page.locator('#checklists input[type=checkbox]').count(),38);
   assert.equal(await page.locator('#checklists input[type=checkbox]:checked').count(),2);
   assert.equal(await page.locator('#checklists input[type=checkbox]:not(:disabled)').count(),0);
   assert.equal(await page.locator('#task-B03 input:checked,#task-B04 input:checked').count(),2);
   assert.equal(await page.locator('#checklists a[href="https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html"]').count(),1);
   assert.equal(await page.locator('#checklists a[href="https://services.digital.go.jp/en/visit-japan-web"]').count(),1);
   assert.equal(await page.locator('#checklists [data-t="checklistHeading"]').textContent(),lang==='en'?'Before we go · tracked tasks':'出发前准备 · 任务追踪');
   assert.equal(await page.locator('#tripTaskSummary').textContent(),lang==='en'?'2 / 38 complete':'2 / 38 已完成');
   assert.equal(await page.locator('.task-ref').first().textContent(),'B01');
   assert.equal(await page.locator('#task-T01 .task-ref').textContent(),'T01');
   assert.equal(await page.locator('#task-P15 .task-ref').textContent(),'P15');
   const text=await page.locator('main').innerText();assert.doesNotMatch(text,/Option [AB]|方案[AB]|10 nights|10晚|Tokyo|东京|April 11|4月11日|Mikawaya|三河屋/);
   assert.ok(text.includes(lang==='en'?'8 nights':'8晚'));
   const dates=await page.locator('.day .date').evaluateAll(nodes=>nodes.map(node=>node.firstChild.textContent));assert.deepEqual(dates,lang==='en'?expectedDates:Array.from({length:9},(_,i)=>`4月${19+i}日`));
   for(const [index,part]of [[1,'Suiren'],[3,lang==='en'?'Tōka-an':'桃花庵'],[4,lang==='en'?'Fushimi':'伏见稻荷'],[5,'Mouriya'],[6,lang==='en'?'Gōra Kadan':'强罗花坛']])assert.ok((await page.locator('.day').nth(index).textContent()).includes(part));
   assert.ok((await page.locator('.day').last().textContent()).includes(lang==='en'?'if the eventual flight':'最终航班时间允许'));
   assert.ok((await page.locator('.day.anniv').textContent()).includes(lang==='en'?'APR 24':'4月24日'));
   assert.ok((await page.locator('[data-t="chooseIntro"]').textContent()).includes('The Gate Hotel Kyoto Takasegawa'));
   assert.ok((await page.locator('.day').first().textContent()).includes('The Gate Hotel Kyoto Takasegawa'));
   const kyotoCard=page.locator('.experience-card').filter({hasText:lang==='en'?'The Gate Kyoto · selected':'京都 The Gate · 已选'});
   assert.equal(await kyotoCard.count(),1);
   assert.doesNotMatch(await kyotoCard.locator('h3').textContent(),/confirm|book|预订|确认/i);
   const goracard=page.locator('.experience-card').filter({hasText:lang==='en'?'Gōra Kadan · selected':'强罗花坛 · 所选'});
   assert.equal(await goracard.count(),1);assert.doesNotMatch(await goracard.locator('h3').textContent(),/confirm|book|预订|确认/i);
   assert.equal(await goracard.locator('a').getAttribute('href'),'ryokan-comparison.html?lang='+lang);
   assert.equal(await page.locator('.experience-card a[href^="kyoto-hotels.html"]').count(),1);
   assert.equal(await page.locator('.experience-card a[href^="tea-ceremony.html"]').count(),1);
   assert.equal(await page.locator('.experience-card a[href^="wagyu-dinner.html"]').count(),1);
   assert.equal(await page.locator('#experiences > p a[href^="sushi-classes.html"],#experiences > p a[href^="ryokan-comparison.html"]').count(),0);
   assert.ok((await page.locator('.experience-card').filter({hasText:lang==='en'?'Suiren sushi class':'Suiren 寿司课'}).textContent()).includes(lang==='en'?'curriculum is accepted':'已接受公开课程'));
   assert.ok((await page.locator('#budgetCentral').textContent()).includes(lang==='en'?'Lodging subtotal':'住宿小计'));
   assert.ok((await page.locator('[data-t="budgetCaution"]').textContent()).includes(lang==='en'?'retired':'停用'));
   const hotelAmounts=await page.locator('#budgetBreakdown strong').allTextContents();
   const subtotal=await page.locator('#budgetTotal').textContent();
   if(currency==='usd'){assert.equal(subtotal,'≈US$5,238.24');assert.deepEqual(hotelAmounts.slice(0,2),['US$2,655.19','≈US$2,583.05']);}
   if(currency==='jpy'){assert.equal(subtotal,'¥823,862');assert.deepEqual(hotelAmounts.slice(0,2),['¥407,862','¥416,000']);}
   if(currency==='cny'){assert.ok(subtotal.includes('≈CN¥'));assert.ok(hotelAmounts[0].includes('≈CN¥'));}
   assert.equal(hotelAmounts.length,5);
   await page.locator('#budgetEvidence summary').click();assert.ok((await page.locator('#budgetEvidence').innerText()).includes(lang==='en'?'not confirmed':'尚未核实'));await page.locator('#budgetEvidence summary').click();
   const sourceLinks=await page.locator('#sourceList a').evaluateAll(nodes=>nodes.map(node=>[node.textContent,node.getAttribute('href')]));
   assert.deepEqual(sourceLinks,data.S[lang].sourceNames.map((name,i)=>[name+' ↗',!data.sourceURLs[i].startsWith('https://')&&data.sourceURLs[i].endsWith('.html')?data.sourceURLs[i]+'?lang='+lang:data.sourceURLs[i]]));
   const map=await page.locator('#google-embed').getAttribute('src');assert.ok(map.includes('Odawara')&&map.includes('Gora'));assert.ok(map.includes('hl='+(lang==='zh'?'zh-CN':'en')));assert.doesNotMatch(map,/Tokyo/);
   assert.deepEqual(await layout(page),{overflow:false,blank:false});
   if(currency==='usd'&&((width===1440&&lang==='en')||(width===390&&lang==='zh'))){await capture(page,`late-april-${width}-${lang}`);if(process.env.SCREENSHOT_DIR){const style=await page.addStyleTag({content:'.mast{visibility:hidden!important}'});await page.locator('#schedule').screenshot({path:path.join(process.env.SCREENSHOT_DIR,`schedule-${width}-${lang}.png`)});await style.evaluate(node=>node.remove());}}
   itinerary++;
  }
 }
 // GitHub-published task statuses remain stable after refresh/language changes.
 await page.goto(origin+'/index.html');
 assert.equal(await page.locator('#tripTaskSummary').textContent(),'2 / 38 complete');
 assert.equal(await page.locator('#task-B03 input').isChecked(),true);
 assert.equal(await page.locator('#task-B04 input').isChecked(),true);
 assert.equal(await page.locator('#task-B05 input').isChecked(),false);
 assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
 await page.reload();
 assert.equal(await page.locator('#task-B03 input').isChecked(),true);
 await page.locator('#lang-zh').click();
 assert.equal(await page.locator('#tripTaskSummary').textContent(),'2 / 38 已完成');
 assert.equal(await page.locator('#task-P15 .task-ref').textContent(),'P15');
 await page.locator('#lang-en').click();
 assert.equal(await page.locator('#tripTaskSummary').textContent(),'2 / 38 complete');
 assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
 for(const route of ['experiences.html','tea-ceremony.html','wagyu-dinner.html','kyoto-hotels.html','sushi-classes.html'])for(const width of [320,390,768,1440])for(const lang of ['en','zh']){
  await page.setViewportSize({width,height:950});await page.goto(`${origin}/${route}?lang=${lang}`);
  assert.equal(await page.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
  assert.deepEqual(await layout(page),{overflow:false,blank:false});const text=await page.locator('main').innerText();assert.doesNotMatch(text,/Option [AB]|方案[AB]|April 1[0-8]|4月1[0-8]日/);
  assert.equal(await page.locator('form,input,select,textarea,iframe').count(),0);
  if(route==='sushi-classes.html')assert.ok(text.includes(lang==='en'?'accepted':'接受'));
  if(route==='experiences.html'){
   assert.equal(await page.locator('.card').count(),5);
   for(const name of ['kyoto-hotels.html','tea-ceremony.html','sushi-classes.html','wagyu-dinner.html','ryokan-comparison.html'])assert.equal(await page.locator('.card a[href^="'+name+'"]').count(),1);
   assert.doesNotMatch(text,/Fukujuen|Komurasaki|抹茶工作坊候选/);
  }else if(route==='tea-ceremony.html'||route==='wagyu-dinner.html'||route==='kyoto-hotels.html'){
   assert.equal(await page.locator('.card').count(),{'tea-ceremony.html':3,'wagyu-dinner.html':4,'kyoto-hotels.html':4}[route]);
   if(route==='tea-ceremony.html')assert.equal(await page.locator('#tokaan.preferred').count(),1);
   if(route==='wagyu-dinner.html')assert.equal(await page.locator('#mouriya.preferred').count(),1);
   if(route==='kyoto-hotels.html'){
    assert.ok(text.includes(lang==='en'?'USD':'美元'));
    assert.equal(await page.locator('#gate.preferred').count(),1);
    assert.ok(text.includes('The Gate Hotel Kyoto Takasegawa'));
    assert.ok(text.includes(lang==='en'?'selected':'已选'));
   }
  }else{
   assert.equal(await page.locator('.card').count(),6);assert.equal(await page.locator('#suiren.preferred').count(),1);assert.deepEqual(await page.locator('.card').evaluateAll(nodes=>nodes.map(node=>node.dataset.option)),['A','B','C','D','E','F']);
   assert.ok((await page.locator('[data-copy="schedule"]').textContent()).includes(lang==='en'?'April 25':'4月25日'));assert.equal(await page.locator('#rice-criteria li').count(),5);
   assert.ok((await page.locator('#suiren').textContent()).includes(lang==='en'?'not a blocker':'不作为选择障碍'));
  }
  for(const a of await page.locator('.source a').all()){assert.ok((await a.getAttribute('href')).startsWith('https://'));assert.equal(await a.getAttribute('rel'),'noopener noreferrer');}
  assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);if((width===1440&&lang==='en')||(width===390&&lang==='zh'))await capture(page,`${route.replace('.html','')}-${width}-${lang}`);comparisons++;
 }
 for(const width of [390,1440])for(const lang of ['en','zh']){
  await page.setViewportSize({width,height:950});const base=origin+'/japan-anniversary-2027/';
  for(const [selector,destination]of [['[data-t="navExperiencesCompare"]','experiences.html'],['.experience-card a[href^="sushi-classes.html"]','sushi-classes.html'],['.experience-card a[href^="ryokan-comparison.html"]','ryokan-comparison.html'],['.experience-card a[href^="tea-ceremony.html"]','tea-ceremony.html'],['.experience-card a[href^="wagyu-dinner.html"]','wagyu-dinner.html'],['.experience-card a[href^="kyoto-hotels.html"]','kyoto-hotels.html'],['#sourceList a[href^="sushi-classes.html"]','sushi-classes.html']]){
   await page.goto(base+'index.html');await page.locator('#lang-'+lang).click();const entry=page.locator(selector);let target=page;
   if(await entry.getAttribute('target')==='_blank'){const popup=page.waitForEvent('popup');await entry.click();target=await popup;}else await entry.click();
   await target.waitForURL(base+destination+'?lang='+lang);assert.equal(await target.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
   const other=lang==='zh'?'en':'zh';await target.locator('#lang-'+other).click();await target.locator('.back').first().click();await target.waitForURL(base+'index.html?lang='+other);assert.equal(await target.locator('html').getAttribute('lang'),other==='zh'?'zh-CN':'en');
   if(target!==page)await target.close();navigation++;
  }
 }
 for(const suffix of ['', '?lang=invalid','?opt=B']){await page.goto(origin+'/index.html'+suffix);assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.equal(await page.locator('.day').count(),9);assert.equal(await page.locator('.pick').count(),0);}
 await page.goto(origin+'/sushi-classes.html?lang=zh');await page.locator('#lang-en').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('html').getAttribute('lang'),'en');
 assert.deepEqual(errors,[]);console.log(JSON.stringify({itineraryConfigurations:itinerary,comparisonConfigurations:comparisons,navigationRoundTrips:navigation,privacyFiles,days:9,nights:8,tripChoices:1,budget:'two hotels; USD actual plus estimated quote',jsErrors:errors,external:'blocked; no live availability or map claims'},null,2));
 }finally{await env.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
