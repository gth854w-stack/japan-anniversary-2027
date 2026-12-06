// Run with Node.js and Playwright installed: node tests/experiences.cjs
// No answers are submitted or stored; external requests are blocked.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
// Pin the last approved itinerary; only budget fields may change.
const baseline = execFileSync('git', ['show', 'bf26dcd:index.html'], { cwd: root, encoding: 'utf8' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://localhost').pathname.replace(/^\/japan-anniversary-2027(?=\/)/, '');
  if (name === '/baseline.html') { res.setHeader('Content-Type', 'text/html'); return res.end(baseline); }
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404); return res.end(); }
    res.setHeader('Content-Type', types[path.extname(file)] || 'text/plain'); res.end(data);
  });
});
let browser;
let comparisons = 0, regressions = 0;
const vm = require('node:vm');
function reportData(html) {
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1].split("document.getElementById('lang-en').addEventListener")[0];
  return JSON.parse(vm.runInNewContext(script+';JSON.stringify({S,COSTS,FX,dest,exps,photos,sourceURLs})',{URLSearchParams,window:{location:{search:''}}}));
}
const before=reportData(baseline), after=reportData(fs.readFileSync(path.join(root,'index.html'),'utf8'));
assert.deepEqual(after.COSTS.A.scenarios,[560910,759000,1095720]);
assert.deepEqual(after.COSTS.B.scenarios,[660555,902880,1300363]);
assert.deepEqual(after.COSTS.A.lines[2],[5400,12600]);
assert.deepEqual(after.COSTS.B.lines[3],[7300,15550],'April Tokyo reform included');
assert.equal(12*1000+16*1500+10*2000+6000,after.COSTS.A.lines[3][0],'Other meals exclude ryokan, class and Mouriya');
assert.equal(16*1000+20*1500+14*2000+8000,after.COSTS.B.lines[4][0]);
assert.equal(5400+24200+12800+8000+8000,after.COSTS.A.lines[8][0],'Transport includes one 3-day Hakone pass');
assert.equal(after.FX.JPY,1);
assert.equal(after.FX.USD,1.0801/173.95);
assert.equal(after.FX.CNY,7.2049/173.95);
for(const plan of ['A','B']) {
 const c=after.COSTS[plan];
 assert.equal(c.lines.length,plan==='A'?10:11);
 for(let i=0;i<2;i++) assert.equal(c.lines.reduce((sum,row)=>sum+row[i],0),c.total[i],'Unrounded range must sum exactly');
 assert.equal(c.centers.reduce((sum,n)=>sum+n,0),c.central,'Central total must sum exactly');
 assert.deepEqual(c.contingency,c.subtotal.map((n,i)=>Math.round(n*[.05,.1,.15][i])));
 assert.ok(c.total[0]<c.central&&c.central<c.total[1]);
 assert.deepEqual(c.lines[plan==='A'?6:7],[48400,54000],'Suiren includes both interpretation fees');
 assert.deepEqual(c.lines[plan==='A'?5:6],[34000,50000],'One Tōka-an package allowance');
}
assert.deepEqual(after.dest,before.dest);assert.deepEqual(after.photos,before.photos);
const changedKeys = new Set(['totalLabel','budgetCaution','budgetA','budgetB']);
for(const lang of ['en','zh']) {
  for(const [key,value] of Object.entries(before.S[lang])) if(!changedKeys.has(key)) assert.deepEqual(after.S[lang][key],value,`Unrelated translation changed: ${lang}/${key}`);
  for(const plan of ['A','B']) {
    const a=after.S[lang]['day'+plan], b=before.S[lang]['day'+plan];
    assert.deepEqual(a.map(day=>day.slice(0,2)),b.map(day=>day.slice(0,2)),'Dates and weekdays must stay fixed');
    for(let i=0;i<b.length;i++)if(!(plan==='A'?[4,5]:[2,4]).includes(i))assert.deepEqual(a[i],b[i],'Only approved schedule rows may change');
    assert.equal(after.S[lang]['budget'+plan].length,after.COSTS[plan].lines.length);
    assert.deepEqual(a,b,'Budget refresh must preserve every itinerary description');
  }
  for(const i of [0,2,3,4])assert.deepEqual(after.S[lang].notes[i],before.S[lang].notes[i]);
  assert.equal(after.S[lang].sourceNames.length,after.sourceURLs.length);
  assert.equal(after.S[lang].exp3T,undefined,'Remove dormant workshop data');
}
assert.deepEqual(after.sourceURLs,before.sourceURLs);
assert.deepEqual(after.exps,before.exps,'Provider card links/photos stay unchanged');
assert.equal(new Date(Date.UTC(2027,3,12)).getUTCDay(),1);
assert.equal(new Date(Date.UTC(2027,3,13)).getUTCDay(),2);
assert.equal(16500+7700,24200);assert.equal((16500+7700)*2,48400);
// Preserve all six research candidates and existing evidence. Only D's approved
// preference, updated published price and pre-booking questions change.
function sushiData(source){return JSON.parse(vm.runInNewContext(source.split('let language =')[0]+';JSON.stringify(sushiCandidates)'));}
const priorSushi=sushiData(execFileSync('git',['show','1458cc4:sushi-classes.js'],{cwd:root,encoding:'utf8'}));
const currentSushi=sushiData(fs.readFileSync(path.join(root,'sushi-classes.js'),'utf8'));
assert.deepEqual(currentSushi.map(item=>item.code),['A','B','C','D','E','F']);
assert.equal(currentSushi.filter(item=>item.preferred).length,1);
for(const [i,candidate]of currentSushi.entries()){
  if(candidate.code!=='D')assert.deepEqual(candidate,priorSushi[i]);
  else for(const [key,value]of Object.entries(priorSushi[i]))if(!['practical','ask'].includes(key))assert.deepEqual(candidate[key],value);
}
(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin=`http://127.0.0.1:${server.address().port}`;
  browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),headless:true,args:['--no-sandbox']});
  const context=await browser.newContext();context.setDefaultTimeout(10000);context.setDefaultNavigationTimeout(10000);
  await context.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>{const style=document.createElement('style');style.textContent='html{scroll-behavior:auto!important}';document.head.append(style);}));
  const errors=[], external=[];
  context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
  await context.route('**/*',route=>{if(route.request().url().startsWith(origin))return route.continue();external.push(route.request().url());return route.abort();});
  const page=await context.newPage();
  const stableIds=['atelier','musubu','moon-back','suiren','satoru-akiko','roujiya'];
  const expectedRice={en:['already cooked','unconfirmed','freshly cooked','making rice','in a pot','Klook explicitly'],zh:['米饭已煮好','尚未确认','刚煮好的米饭','制作米饭','锅中煮','Klook 明确']};
  for(const route of ['experiences.html','sushi-classes.html'])for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});await page.goto(origin+'/'+route);
    for(const lang of ['en','zh']){
      await page.locator('#lang-'+lang).click();assert.equal(await page.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':'en');
      assert.equal(await page.locator('#lang-'+lang).getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('form,iframe,input,textarea,select,button[type="submit"]').count(),0);
      if(route==='experiences.html'){
        assert.equal(await page.locator('.card').count(),14);assert.equal(await page.locator('.card.preferred').count(),3);
        for(const id of ['tokaan','mouriya','suiren'])assert.ok((await page.locator(`[data-candidate="${id}"]`).getAttribute('class')).includes('preferred'));
        for(const [id,state] of [['camellia','former'],['komurasaki','removed'],['atelier','alternative'],['kosa','former']]){
          const card=page.locator(`[data-candidate="${id}"]`);assert.ok((await card.getAttribute('class')).includes(state));assert.equal(await card.locator('.status').textContent(),lang==='en'?({former:'Previous choice · no longer recommended',removed:'Separate workshop removed · not planned',alternative:'Historical alternative · unselected'})[state]:({former:'原选择 · 不再推荐',removed:'已取消单独工作坊 · 不在计划中',alternative:'历史备选 · 尚未选定'})[state]);
        }
        for(const id of ['tokaan','taihoan','fukujuen-uji'])assert.equal(await page.locator(`[data-candidate="${id}"] .chip`).textContent(),lang==='en'?'Suggested by travelers (wife/user)':'旅行者提出（妻子／用户）');
        assert.ok((await page.locator('[data-candidate="atelier"] .option-code').textContent()).includes(lang==='en'?'Historical':'历史'));
        assert.ok((await page.locator('#matcha .category-intro').textContent()).includes(lang==='en'?'no separate matcha workshop':'不安排单独抹茶课'));
        assert.ok((await page.locator('#answer-template').textContent()).includes(lang==='en'?'Sushi-only = D':'寿司专项 = D'));
        assert.equal(await page.locator('#sushi a[href^="sushi-classes.html"]').getAttribute('href'),'sushi-classes.html?lang='+lang);
        assert.equal(await page.locator('dd').count(),42);
        assert.equal(await page.locator('[data-candidate="suiren"] .option-code').textContent(),lang==='en'?'Sushi-only = D':'寿司专项 = D');
        assert.ok((await page.locator('[data-candidate="suiren"]').textContent()).includes('48,400'));
        assert.equal(await page.locator('[data-candidate="suiren"] .source a').getAttribute('href'),'https://suiren-group.com/school/index_class_en.html');
      }else{
        assert.equal(await page.locator('#sushi-cards .card').count(),6);assert.equal(await page.locator('#rice-criteria li').count(),5);
        assert.equal(await page.locator('.card.preferred').count(),1);assert.equal(await page.locator('#suiren.preferred').count(),1);
        assert.equal(await page.locator('.source a').count(),9);
        for(const [i,id]of stableIds.entries()){
          const card=page.locator('#'+id);assert.equal(await card.getAttribute('data-option'),String.fromCharCode(65+i));
          assert.ok((await card.locator('h3').textContent()).startsWith(String.fromCharCode(65+i)+' · '));
          assert.ok((await card.locator('dd').first().textContent()).includes(expectedRice[lang][i]));
          assert.equal(await card.locator('dd').count(),8);assert.equal(await card.locator('.status').textContent(),id==='suiren'?(lang==='en'?'Preferred · not reserved · April 2027 unconfirmed':'首选 · 尚未预订 · 2027年4月未确认'):(lang==='en'?'Alternative · unselected':'备选 · 未选定'));
        }
        assert.ok((await page.locator('#satoru-akiko').textContent()).includes('Kyoto Green Cuisine'));
        assert.ok((await page.locator('#roujiya').textContent()).includes('404'));
        assert.ok((await page.locator('#suiren').textContent()).includes('7,700'));
        assert.ok((await page.locator('#suiren').textContent()).includes('24,200'));
        assert.ok((await page.locator('#suiren').textContent()).includes('48,400'));
        assert.ok((await page.locator('#suiren').textContent()).includes('2026-12-05'));
        assert.ok((await page.locator('[data-copy="schedule"]').textContent()).includes(lang==='en'?'Tuesday April 13':'4月13日周二'));
        assert.ok((await page.locator('[data-copy="schedule"]').textContent()).includes(lang==='en'?'Saturday April 10':'4月10日周六'));
        assert.ok((await page.locator('#suiren').textContent()).includes(lang==='en'?'100% cancellation':'100%取消费'));
        assert.ok((await page.locator('#answer-template').textContent()).includes('D · Suiren'));
        assert.ok((await page.locator('#answer-template').textContent()).includes('___'));
        assert.ok((await page.locator('#answer-template').textContent()).includes('?'));
        assert.ok((await page.locator('[data-copy="evidenceNote"]').textContent()).includes(lang==='en'?'not independent verification':'不能独立证实'));
      }
      for(const link of await page.locator('.source a').all()){
        assert.ok((await link.getAttribute('href')).startsWith('https://'));assert.equal(await link.getAttribute('target'),'_blank');assert.equal(await link.getAttribute('rel'),'noopener noreferrer');assert.ok(await link.getAttribute('aria-label'));
      }
      assert.doesNotMatch(await page.locator('main').innerText(),/operator undecided|主办方待定|none selected|均未选定/i);
      const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,blank:[...document.querySelectorAll('[data-copy],h1,h2,h3,dd,.chip,.status')].some(e=>!e.textContent.trim()),invisible:[...document.querySelectorAll('.card')].some(e=>!e.getBoundingClientRect().width)}));
      assert.deepEqual(layout,{overflow:false,blank:false,invisible:false});
      assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
      if(process.env.SCREENSHOT_DIR&&[390,1440].includes(width)){
        fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,route.replace('.html','')+'-'+width+'-'+lang+'.png'),fullPage:true});
      }
      comparisons++;
    }
  }
  assert.deepEqual(external,[],'Comparison pages must not contact external services');
  await page.goto(origin+'/sushi-classes.html?lang=zh');assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
  await page.locator('#lang-en').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('html').getAttribute('lang'),'en');
  const oldPage=await context.newPage();await oldPage.goto(origin+'/baseline.html');await page.goto(origin+'/index.html');await page.bringToFront();
  assert.equal(await page.locator('#cur-usd').getAttribute('aria-pressed'),'true');
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});
    for(const plan of ['A','B'])for(const lang of ['en','zh'])for(const currency of ['usd','jpy','cny']){
      await oldPage.evaluate(state=>{opt=state.plan;lang=state.lang;currency=state.currency;update();},{plan,lang,currency:currency.toUpperCase()});
      await page.locator(`.pick[onclick="choosePlan('${plan}')"]`).click();await page.locator('#lang-'+lang).click();await page.locator('#cur-'+currency).click();
      for(const selector of ['.hero','#heroPlan','#routeStopsList'])assert.equal(await page.locator(selector).innerHTML(),await oldPage.locator(selector).innerHTML());
      // Only Option A's visible preferred badge changes in the trip comparison cards.
      const planCards=target=>target.locator('#compareGrid').evaluate(node=>{const clone=node.cloneNode(true);clone.querySelector('.plan:first-child .topline small').textContent='PREFERRED';return clone.innerHTML;});
      assert.equal(await planCards(page),await planCards(oldPage));
      assert.equal(await page.locator('.plan:first-child .topline small').textContent(),after.S[lang].recA);
      const expectedTotals={A:{jpy:'¥560,910–¥1,095,720',usd:'US$3,480–US$6,800',cny:'CN¥23,230–CN¥45,380'},B:{jpy:'¥660,555–¥1,300,363',usd:'US$4,100–US$8,070',cny:'CN¥27,360–CN¥53,860'}};
      assert.equal(await page.locator('#budgetTotal').textContent(),expectedTotals[plan][currency]);
      assert.equal(await page.locator('#budgetBreakdown .budget-line').count(),plan==='A'?10:11);
      const expectedCentral={A:{jpy:'¥759,000',usd:'US$4,710',cny:'CN¥31,440'},B:{jpy:'¥902,880',usd:'US$5,610',cny:'CN¥37,400'}};
      assert.equal(await page.locator('#budgetCentral').textContent(),(lang==='en'?'Central planning total: ':'中位规划总额：')+expectedCentral[plan][currency]);
      assert.ok((await page.locator('#fxNote').textContent()).includes(lang==='en'?'Dec 4, 2026':'2026年12月4日'));
      await page.locator('#budgetEvidence summary').click();
      assert.ok((await page.locator('#budgetEvidence').innerText()).includes('¥48,400'));
      assert.ok((await page.locator('#budgetEvidence').innerText()).includes(lang==='en'?'No separate matcha class':'不计单独抹茶课'));
      assert.equal(await page.locator('#budgetEvidence a').count(),14);
      if(process.env.SCREENSHOT_DIR&&currency==='jpy'&&plan==='A'&&((width===1440&&lang==='en')||(width===390&&lang==='zh'))){
        const budgetCaptureStyle=await page.addStyleTag({content:'.mast{visibility:hidden!important}'});
        await page.locator('#budget').screenshot({path:path.join(process.env.SCREENSHOT_DIR,`budget-${width}-${lang}.png`)});
        await budgetCaptureStyle.evaluate(node=>node.remove());
      }
      await page.locator('#budgetEvidence summary').click();
      for(const [selector,attr]of [['#google-embed','src'],['#externalRoute','href']])assert.equal(await page.locator(selector).getAttribute(attr),await oldPage.locator(selector).getAttribute(attr));
      assert.equal(await page.locator('.experience-card').count(),plan==='A'?10:12);assert.equal(await page.locator('.day').count(),plan==='A'?9:11);
      const active=await page.locator('main').innerText();assert.doesNotMatch(active,/Camellia|Komurasaki|Kōsa|Atelier SUSHI|小紫庵/);
      assert.ok(active.includes('Tōka-an')||active.includes('桃花庵'));assert.ok(active.includes('Mouriya Gion'));assert.doesNotMatch(active,/operator undecided|主办方待定/i);
      const tea=page.locator('.experience-card').filter({hasText:lang==='en'?'Tōka-an tea ceremony':'桃花庵茶道'});
      assert.equal(await tea.locator('a').getAttribute('href'),'https://tokaan.net/');
      const sushi=page.locator('.experience-card').filter({hasText:lang==='en'?'Kyoto Japanese Food Studio / Suiren sushi class':'Kyoto Japanese Food Studio／Suiren 寿司课'});
      assert.equal(await sushi.locator('a').getAttribute('href'),'sushi-classes.html?lang='+lang);assert.ok((await sushi.textContent()).includes(lang==='en'?'raw rice grains':'生米'));
      assert.equal(await page.locator('.experience-card h3').filter({hasText:/matcha|抹茶/i}).count(),0);
      assert.ok((await page.locator('.day').nth(2).textContent()).includes(lang==='en'?'Uji':'宇治'));
      assert.ok((await page.locator('.day').nth(2).textContent()).includes(lang==='en'?'Tōka-an':'桃花庵'));
      const monday=await page.locator('.day').nth(4).textContent();
      const tuesday=await page.locator('.day').nth(5).textContent();
      if(plan==='A'){
        assert.ok(monday.includes(lang==='en'?'Fushimi Inari':'伏见稻荷'));
        assert.ok((await page.locator('.day').nth(4).locator('h3').textContent()).includes(lang==='en'?'optional wandering':'可选漫步'));
        assert.ok(tuesday.includes('Suiren'));assert.ok(tuesday.includes('11:00–13:30'));
        assert.ok(tuesday.includes(lang==='en'?'not confirmed April 2027':'并非2027年4月确认'));
        if(process.env.SCREENSHOT_DIR&&currency==='usd'&&((width===1440&&lang==='en')||(width===390&&lang==='zh'))){
          const captureStyle=await page.addStyleTag({content:'.mast{visibility:hidden!important}'});
          await page.locator('#schedule').screenshot({path:path.join(process.env.SCREENSHOT_DIR,`option-a-schedule-${width}-${lang}.png`)});
          await captureStyle.evaluate(node=>node.remove());
        }
      }else{
        assert.equal(tuesday,await oldPage.locator('.day').nth(5).textContent(),'Keep Option B departure, not a Tuesday class');
        assert.ok(monday.includes(lang==='en'?'No Monday Suiren':'未公布周一 Suiren'));
        const caveat=await page.locator('#recommendation').textContent();
        for(const fragment of (lang==='en'?['Saturday April 10','Monday April 12','alternate compatible class/date','April 13 departure']:['4月10日周六','4月12日周一','兼容的课程／日期','4月13日离开']))assert.ok(caveat.includes(fragment));
      }
      if(currency==='jpy'){
        for(const amount of ['16,500','7,700','24,200','48,400'])assert.ok((await sushi.textContent()).includes(amount));
      }
      assert.ok((await page.locator('.day.anniv').textContent()).includes('Mouriya Gion'));
      assert.ok((await page.locator('.day.anniv').textContent()).includes(lang==='en'?'Not reserved':'未预订'));
      assert.ok((await page.locator('[data-t="budgetCaution"]').textContent()).includes(lang==='en'?'planning scenarios':'规划情景'));
      const sourceLinks=await page.locator('#sourceList a').evaluateAll(nodes=>nodes.map(n=>({label:n.textContent,url:n.getAttribute('href')})));
      assert.deepEqual(sourceLinks.map(item=>item.url),after.sourceURLs.map(url=>url==='sushi-classes.html'?url+'?lang='+lang:url));
      assert.deepEqual(sourceLinks.map(item=>item.label),after.S[lang].sourceNames.map(name=>name+' ↗'));
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      assert.equal(await page.locator('[data-t]').evaluateAll(nodes=>nodes.some(node=>!node.textContent.trim())),false);
      regressions++;
    }
    console.error(`Itinerary regression configurations passed: ${width}px`);
  }
  // Verify round trips from the selected itinerary language, including every entry
  // point, brand/footer links, switching languages and the repository URL prefix.
  let navigationChecks=0;
  for(const width of [390,1440]) {
    await page.setViewportSize({width,height:900});
    for(const lang of ['en','zh']) {
      const htmlLang=lang==='zh'?'zh-CN':'en';
      const base=origin+'/japan-anniversary-2027/';
      for(const selector of ['a[data-t="navSushiCompare"]','.experience-card a[href^="sushi-classes.html"]','#sourceList a[href^="sushi-classes.html"]','a[data-t="navExperiencesCompare"]']) {
        await page.goto(base+'index.html');await page.locator('#lang-'+lang).click();
        const destination=selector.includes('navExperiencesCompare')?'experiences.html':'sushi-classes.html';
        const entry=page.locator(selector);let destinationPage=page;
        if(await entry.getAttribute('target')==='_blank') {
          const popup=page.waitForEvent('popup');await entry.click();destinationPage=await popup;
        }else await entry.click();
        await destinationPage.waitForURL(base+destination+'?lang='+lang);
        assert.equal(await destinationPage.locator('html').getAttribute('lang'),htmlLang);
        for(const link of await destinationPage.locator('a[href^="index.html"]').all())assert.equal(await link.getAttribute('href'),'index.html?lang='+lang);
        await destinationPage.locator('.back').first().click();await destinationPage.waitForURL(base+'index.html?lang='+lang);
        assert.equal(await destinationPage.locator('html').getAttribute('lang'),htmlLang);
        if(destinationPage!==page)await destinationPage.close();
        navigationChecks++;
      }
      await page.goto(base+'experiences.html?lang='+lang);
      await page.locator('#sushi a[href^="sushi-classes.html"]').click();await page.waitForURL(base+'sushi-classes.html?lang='+lang);
      assert.equal(await page.locator('html').getAttribute('lang'),htmlLang);
      await page.locator('#broad-link').click();await page.waitForURL(base+'experiences.html?lang='+lang);
      assert.equal(await page.locator('html').getAttribute('lang'),htmlLang);
      // Changing language on a comparison updates the return path too.
      const other=lang==='zh'?'en':'zh';await page.locator('#lang-'+other).click();
      await page.locator('.brand').click();await page.waitForURL(base+'index.html?lang='+other);
      assert.equal(await page.locator('html').getAttribute('lang'),other==='zh'?'zh-CN':'en');
      navigationChecks++;
    }
  }
  for(const suffix of ['', '?lang=invalid']) {
    await page.goto(origin+'/index.html'+suffix);assert.equal(await page.locator('html').getAttribute('lang'),'en');
  }
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({comparisonConfigurations:comparisons,itineraryConfigurations:regressions,navigationRoundTrips:navigationChecks,budgetTotalsAndAllowances:'recalculated; exact sums and currencies checked',unrelatedContent:'unchanged',jsErrors:errors,externalLoads:'blocked in browser suite; provider research checked separately'},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{await browser?.close();server.close();});
