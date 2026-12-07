'use strict';
const ryokanCopy = {
 en: {
 skip:'Skip to comparison', back:'← Back to the itinerary', kicker:'HAKONE · FOUR CANDIDATES · NONE RESERVED',
 title:'A room, an outdoor onsen, two Japanese dinners',
 intro:'Compare Mikawaya Ryokan, Yama No Chaya, Matsuzakaya Honten and Gōra Kadan for two adults, April 14–16, 2027 (two nights). Mikawaya remains the original candidate; all four are unselected and unreserved.',
 scope:'Discussion only. Option A/B itineraries, Tōka-an tea, Mouriya Gion wagyu and Suiren sushi preferences remain unchanged. These dates belong to Option A; Option B retains its April 13–15 Hakone stay and would need separate quotes. No budget total is changed.',
 criteriaTitle:'The two non-negotiables',
 criteria:'A genuine hot-spring bath outdoors, attached to the booked room, private and suitable for two adults together; plus seasonal Japanese kaiseki and a different second-night dinner. A communal bath, separately reserved private bath, indoor view bath or room occupancy of two does not establish all of these. Ask about tub dimensions, screening, temperature control and uninterrupted use. Official descriptions verify advertised facilities, not lived experience or April availability.',
 checked:'Official sources reviewed December 6, 2026. No dated April 14–16, 2027 quote or inventory verified. All second-night menu arrangements require confirmation.',
 overview:'At a glance', overviewNote:'Scroll the table horizontally on small screens; the complete mobile cards follow. Culinary fit is an editorial assessment from published menus, not an independent quality rating.',
 caption:'Evidence snapshot · all four unselected / unreserved', headings:['Ryokan','Outdoor room bath / two together','Japanese dining fit','Second-night menu'],
 summary:[['Specific outdoor categories; two-person tub unconfirmed','Japanese nabe; formal kaiseki unverified'],['Ajisai explicitly fits two in its outdoor onsen','Strong explicit kaiseki authenticity policy'],['Named outdoor rooms; two-person tub unconfirmed','Seasonal shukuba kaiseki at En'],['Aoi / Fuji / Ume; two-person tub unconfirmed','Seasonal kaiseki, usually in-room']],
 unconfirmed:'Unconfirmed · ask directly', details:'Room-by-room evidence and tradeoffs', room:'Qualifying room categories', together:'Can two adults bathe together?', food:'Cuisine and dining style', second:'Second-night variation', access:'Location and transit', trade:'Service style and tradeoffs', price:'Published price indicator · not an April quote', impact:'Potential Option A impact', source:'Official sources',
 budgetTitle:'Budget impact without changing the plan',
 budget:'Option A’s existing two-night half-board ryokan allowance for two is ¥120,000 / ¥160,000 / ¥220,000 (minimum / central / maximum). Its total remains ¥560,910 / ¥759,000 / ¥1,095,720. These allowances do not guarantee an outdoor room bath. Indicators are not comparable quotes: plan, room, taxes and dates differ.',
 formula:'For a later approved update: central subtotal = ¥690,000 − ¥160,000 + Q + E. Central total = new subtotal + round(new subtotal × 10%). Q is a comparable two-night, two-adult half-board room quote including consumption tax/service; E is the net change to extras, transport or separately budgeted taxes.',
 budgetExamples:'Illustrations only, E = 0: repeating Ajisai’s ¥135,430 nightly indicator gives Q = ¥270,860 and a hypothetical central total of ¥880,946 (+¥121,946). Repeating Matsuzakaya’s ¥107,800 starting indicator gives Q = ¥215,600 and a hypothetical ¥820,160 (+¥61,160). Neither is an April forecast, available offer or revised trip total. No comparable numeric rate was verified for Mikawaya’s outdoor rooms or Gōra Kadan’s qualifying suites.',
 reconcile:'Request the same room for both nights, two dinners with different menus, two Japanese breakfasts, all mandatory charges and cancellation terms. Keep included meals counted once. Reconcile the existing ¥600 Hakone bathing-tax allowance against any tax collected in Q; allow separately for drinks, optional dishes, taxis or forwarding. The published Matsuzakaya dinner-drink change matters. Refresh actual quotes before any selection; no extra onsen fee is assumed for a room-attached bath.',
 budgetLink:'Existing budget evidence and assumptions', answerTitle:'Discuss the options', answerIntro:'Copy into your own message. This page sends no answers, stores no preferences and makes no booking. A shortlist for discussion is not a selection.',
 template:'Ryokan shortlist / no decision yet = ___\nExact room category = ___\nTwo adults together in private room-attached OUTDOOR onsen confirmed? = ___\nTwo different Japanese kaiseki dinners + Japanese breakfasts confirmed? = ___\nApril 14–16, 2027 same-room availability / quote = ___\nTwo-night total, tax/service, drinks, transport, cancellation = ___\nBudget increase acceptable for discussion = ___\nQuestions / tradeoffs = ___\nStatus = unselected / unreserved; do not alter itinerary or budget',
 copy:'Copy discussion template', copied:'Template copied.', copyFailed:'Copy unavailable. Select the template above and copy it manually.', sushi:'Sushi class comparison', experiences:'Tea and dinner decisions', languageLabel:'Comparison language', navLabel:'Ryokan candidates'
 },
 zh: {
 skip:'跳至比较',back:'← 返回原行程',kicker:'箱根 · 四个候选 · 均未预订',title:'一间客房、露天温泉、两晚日式料理',
 intro:'为两位成人比较三河屋、山之茶屋、松坂屋本店与强罗花坛，目标日期2027年4月14–16日（两晚）。三河屋仍为原候选；四家均未选定、未预订。',
 scope:'仅供讨论。方案A／B行程、桃花庵茶道、Mouriya Gion 和牛及 Suiren 寿司首选保持原样。此日期属于方案A；方案B仍为4月13–15日在箱根，须另取报价。预算总额未改动。',
 criteriaTitle:'两项核心要求',criteria:'真正的温泉浴池，位于室外、附于所订客房、私密且适合两位成人同时使用；以及时令日式怀石与不同的第二晚晚餐。公共浴池、另约包场浴池、室内景观浴池、双人客房容量均不能证明完全符合。须询问浴池尺寸、遮挡、温度调节及连续使用。官方介绍只能证实宣传设施，不能独立验证实际体验或4月房态。',
 checked:'官方资料核查于2026年12月6日。未核实2027年4月14–16日指定日期报价或房态。所有第二晚菜单安排均须确认。',
 overview:'快速比较',overviewNote:'小屏幕可横向滚动表格，下方有完整手机卡片。料理契合度基于公开菜单，为本页判断，非独立质量评级。',caption:'证据概览 · 四家均未选定／未预订',headings:['旅馆','客房露天温泉／双人同浴','日式料理契合度','第二晚菜单'],
 summary:[['指定露天房型；双人浴池容量未确认','日式火锅；正式怀石未核实'],['紫阳花露天温泉明确可容纳两人','明确维护怀石本真风味政策'],['指定露天客房；双人浴池容量未确认','「えん」餐厅时令宿场会席'],['葵／藤／梅；双人浴池容量未确认','时令怀石，通常房内用餐']],
 unconfirmed:'未确认 · 须直接询问',details:'具体房型证据与取舍',room:'符合露天条件的房型',together:'两位成人能否同时入浴？',food:'料理与用餐方式',second:'第二晚菜式变化',access:'位置与交通',trade:'服务风格与取舍',price:'公开价格参考 · 非4月报价',impact:'对方案A的潜在影响',source:'官方来源',
 budgetTitle:'比较预算影响，保留原计划',budget:'方案A现有双人两晚含早晚餐旅馆预算为¥120,000／¥160,000／¥220,000（低／中／高）。旅行总额仍为¥560,910／¥759,000／¥1,095,720。此预算不保证客房露天温泉。各起价的套餐、房型、税费及日期不同，不能当作同条件报价。',
 formula:'日后经批准再更新：中位小计 = ¥690,000 − ¥160,000 + Q + E。中位总额 = 新小计 + 四舍五入（新小计 × 10%）。Q 为可比的双人两晚含早晚餐报价（含消费税／服务费）；E 为额外项目、交通或另列税费的净变化。',
 budgetExamples:'仅示意，假设 E = 0：紫阳花单晚参考价¥135,430乘二，Q = ¥270,860，假设中位总额为¥880,946（增加¥121,946）。松坂屋单晚起价¥107,800乘二，Q = ¥215,600，假设总额¥820,160（增加¥61,160）。均非4月预测、可订报价或新的旅行总额。三河屋合格露天房与强罗花坛合格套房均未核实可比数字房价。',
 reconcile:'索取两晚同房、不同菜单的两顿日式怀石、两顿日式早餐、全部必付费用与取消条款。套餐餐食只计算一次。若 Q 已收入汤税，应与现有箱根¥600预留核对，避免重复；饮品、加菜、出租车及行李转运另算。松坂屋晚餐饮品收费变化须注意。选定前刷新真实报价；客房附属浴池不另假设温泉费。',budgetLink:'现有预算证据与假设',
 answerTitle:'讨论候选',answerIntro:'可复制至自己的消息。本页不会发送答案、保存偏好或预订。讨论名单不代表选定。',
 template:'旅馆讨论名单／尚未决定 = ___\n具体房型 = ___\n已确认两位成人可在客房附属的私密露天温泉同时入浴？= ___\n已确认两晚不同的日式怀石晚餐及日式早餐？= ___\n2027年4月14–16日同房房态／报价 = ___\n两晚总价、税费／服务费、饮品、交通、取消条款 = ___\n可讨论的预算增幅 = ___\n疑问／取舍 = ___\n状态 = 未选定／未预订；不得改动行程或预算',copy:'复制讨论模板',copied:'模板已复制。',copyFailed:'无法自动复制，请选中上方模板并手动复制。',sushi:'寿司课程比较',experiences:'茶道与晚餐决定',languageLabel:'比较页面语言',navLabel:'旅馆候选'
 }
};
let language = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
const el = (tag, text, className) => { const node=document.createElement(tag); if(text!==undefined)node.textContent=text; if(className)node.className=className; return node; };
function renderRyokan() {
 const t=ryokanCopy[language], n=language==='zh'?1:0;
 document.documentElement.lang=n?'zh-CN':'en'; document.title=n?'箱根温泉旅馆比较 · 日本2027':'Hakone ryokan comparison · Japan 2027';
 const url=new URL(location.href); url.searchParams.set('lang',language); history.replaceState(null,'',url);
 document.querySelectorAll('[data-copy]').forEach(node=>node.textContent=t[node.dataset.copy]);
 for(const code of ['en','zh'])document.getElementById('lang-'+code).setAttribute('aria-pressed',String(code===language));
 document.getElementById('language-control').setAttribute('aria-label',t.languageLabel);
 const nav=document.getElementById('candidate-nav');nav.replaceChildren();nav.setAttribute('aria-label',t.navLabel);
 const cards=document.getElementById('ryokan-cards');cards.replaceChildren();
 const head=el('tr');t.headings.forEach(text=>{const th=el('th',text);th.scope='col';head.append(th)});document.getElementById('overview-head').replaceChildren(head);
 const body=document.getElementById('overview-body');body.replaceChildren();
 ryokanCandidates.forEach((item,i)=>{
  const link=el('a',item.name[n]);link.href='#'+item.id;nav.append(link);
  const row=el('tr'),name=el('th');name.scope='row';const jump=el('a',item.name[n]);jump.href='#'+item.id;name.append(jump);row.append(name,...t.summary[i].map(text=>el('td',text)),el('td',t.unconfirmed));body.append(row);
  const card=el('article',undefined,'card');card.id=item.id;card.setAttribute('aria-labelledby',item.id+'-title');
  const title=el('h3',item.name[n]);title.id=item.id+'-title';card.append(el('p',item.status[n],'status'),title);
  const dl=el('dl');for(const key of ['room','together','food','second','access','trade','price','impact'])dl.append(el('dt',t[key]),el('dd',item[key][n]));card.append(dl);
  const sources=el('div',undefined,'source');sources.append(el('p',t.source));
  item.sources.forEach(([label,url])=>{const line=el('div'),a=el('a',label+' ↗','resource');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',item.name[n]+': '+label);line.append(a);sources.append(line)});
  card.append(sources);cards.append(card);
 });
 document.getElementById('answer-template').textContent=t.template;document.getElementById('copy-status').textContent='';
 document.querySelectorAll('a[href]').forEach(a=>{const target=new URL(a.getAttribute('href'),location.href);if(target.origin===location.origin && ['index.html','experiences.html','sushi-classes.html'].includes(target.pathname.split('/').pop())){target.searchParams.set('lang',language);a.href=target.href;}});
}
for(const code of ['en','zh'])document.getElementById('lang-'+code).addEventListener('click',()=>{language=code;renderRyokan()});
document.getElementById('copy-template').addEventListener('click',async()=>{
 const t=ryokanCopy[language], text=t.template;
 try {await navigator.clipboard.writeText(text);document.getElementById('copy-status').textContent=ryokanCopy[language].copied;}
 catch {document.getElementById('copy-status').textContent=ryokanCopy[language].copyFailed;}
});
renderRyokan();
