'use strict';
const hotels=[
  {
    "id": "celestine",
    "name": "Hotel The Celestine Kyoto Gion",
    "type": [
      "Quiet Gion comfort",
      "祇园静谧舒适"
    ],
    "area": [
      "Southern Higashiyama / Gion",
      "东山南部／祇园"
    ],
    "fit": [
      "Strong fit for traditional neighborhoods and Japanese-influenced hospitality. Official hotel access details a free shuttle from Kyoto Station and approximately 10 minutes on foot from Gion-Shijo.",
      "适合体验传统街区与日式待客之道。官方交通说明有京都站免费接驳，距祇园四条站步行约10分钟。"
    ],
    "strength": [
      "Quiet base, historic lanes, Yasaka Endo Japanese restaurant; station transfer assistance.",
      "环境安静、古街道、Yasaka Endo 日式餐厅、京都站接驳。"
    ],
    "trade": [
      "Less immediate proximity to central shopping and some trains; verify exact shuttle times and six-night room comfort.",
      "购物中心及部分电车较远；须核实接驳时刻与六晚房间舒适度。"
    ],
    "url": "https://www.celestinehotels.jp/en/kyoto-gion/",
    "evidence": "https://www.celestinehotels.jp/en/kyoto-gion/access/"
  },
  {
    "id": "gate",
    "name": "The Gate Hotel Kyoto Takasegawa by Hulic",
    "type": [
      "Selected Kyoto hotel · central base",
      "已选京都酒店 · 市中心基地"
    ],
    "area": [
      "Kawaramachi / Kiyamachi",
      "河原町／木屋町"
    ],
    "fit": [
      "Convenient for the Mouriya dinner neighborhood, riverside walks and the Keihan railway for Uji. The official hotel lists about a 3-minute walk to Kyoto-Kawaramachi Station.",
      "适合纪念晚餐、市中心河畔散步及前往宇治的京阪电车线路。官方称步行约3分钟到京都河原町站。"
    ],
    "strength": [
      "Walkable restaurants, Pontocho and shopping; especially practical for six nights.",
      "餐馆、先斗町与购物区步行可达；六晚住宿方便。"
    ],
    "trade": [
      "Central nightlife can be lively; request a quiet room and verify room size / laundry arrangements.",
      "市中心夜生活可能热闹；须询问安静房间、面积与洗衣安排。"
    ],
    "url": "https://www.gate-hotel.jp/en/kyoto/",
    "evidence": "https://www.gate-hotel.jp/en/kyoto/access.html"
  },
  {
    "id": "nohga",
    "name": "Nohga Hotel Kiyomizu Kyoto",
    "type": [
      "Modern design / potentially better value",
      "现代设计／或更具性价比"
    ],
    "area": [
      "Kiyomizu-Gojo / Higashiyama",
      "清水五条／东山"
    ],
    "fit": [
      "Kyoto craft details and a walkable base near Kiyomizu-Gojo. Its restaurant is modern, with Western-influenced cooking; not a kaiseki-focused hotel, which is fine given your separately booked Hakone dining plan.",
      "以京都工艺设计为特色，清水五条步行方便。餐饮较现代并带西式元素，不是怀石型住宿；箱根已安排专门的日式餐饮。"
    ],
    "strength": [
      "Contemporary rooms, bakery and rooftop; official luggage-delivery service.",
      "现代客房、面包店与屋顶空间；官网提供行李寄送服务。"
    ],
    "trade": [
      "Not an old-world machiya stay; walk to some central restaurants is longer.",
      "并非传统町屋旅馆；前往部分市中心餐馆步行较远。"
    ],
    "url": "https://www.nohgahotel.com/kiyomizu/en/",
    "evidence": "https://www.nohgahotel.com/kiyomizu/en/rooms/"
  },
  {
    "id": "sowaka",
    "name": "SOWAKA",
    "type": [
      "Authentic heritage splurge",
      "传统建筑高端之选"
    ],
    "area": [
      "Gion / Yasaka",
      "祇园／八坂"
    ],
    "fit": [
      "A restored historic Japanese building with individually designed rooms and seasonal Japanese cuisine at Gion Loka. Particularly strong cultural atmosphere.",
      "修复后的传统日式建筑，每间客房设计各异，Gion Loka 提供时令日本料理。文化氛围突出。"
    ],
    "strength": [
      "Intimate heritage character, garden setting and easy Higashiyama walks.",
      "小型历史建筑、庭园氛围，东山步行方便。"
    ],
    "trade": [
      "Likely premium relative to modern alternatives; exact room matters, especially for a six-night stay. No verified April quote.",
      "相对现代酒店可能较贵；六晚应仔细选房。尚无4月确认报价。"
    ],
    "url": "https://sowaka.com/eng/",
    "evidence": "https://sowaka.com/eng/access/"
  }
];
const copy={
  "en": {
    "title": "Kyoto hotels · six-night shortlist",
    "intro": "The Gate Hotel Kyoto Takasegawa is selected for the six-night Kyoto segment, April 19–25, 2027. Other hotels remain historical alternatives. Flights and activities are not yet confirmed.",
    "caution": "Research history only. The Gate is selected; personal confirmation, room category, exact payments and reservation terms remain in private records. The remaining hotels are not currently being considered for booking. Public published-rate comparisons are not the traveler’s actual charges.",
    "back": "← Back to itinerary",
    "hub": "All options",
    "label": "What makes it suitable",
    "strength": "Advantages",
    "trade": "Tradeoffs and questions",
    "price": "Six-night price (USD)",
    "unknown": "Private: no payment information published",
    "source": "Hotel website / Booking",
    "evidence": "Official information",
    "criteria": "What to compare before booking",
    "checks": "Quiet room for six nights; ideally at least 25–30 m² if available; walking time to stations; laundry and luggage service; Japanese breakfast preference; cancellation terms; total USD price, Kyoto city accommodation tax and what is included. Exact room sizes and pricing depend on selected categories.",
    "note": "Research notes based on supplier pages checked December 27, 2026. Editorial comparisons, not verified rankings or availability."
  },
  "zh": {
    "title": "京都酒店 · 六晚候选",
    "intro": "2027年4月19—25日京都六晚已选 The Gate Hotel Kyoto Takasegawa。其他酒店仅作为历史备选。机票与体验活动仍待确认。",
    "caution": "本页仅保留酒店研究历史。已选择 The Gate；个人确认、实际房型、付款金额及预订条款仅存私人记录。其他酒店暂不考虑预订。公开报价不等于旅行者实际支出。",
    "back": "← 返回行程",
    "hub": "全部选项",
    "label": "适合之处",
    "strength": "优势",
    "trade": "取舍与待核实事项",
    "price": "六晚价格（美元）",
    "unknown": "仅私下记录付款信息",
    "source": "酒店官网／预订",
    "evidence": "官方资料",
    "criteria": "预订前比较",
    "checks": "六晚安静客房；如有条件可选25–30平方米以上；至电车站步行距离；洗衣与行李服务；日式早餐选项；取消政策；含京都住宿税与必要费用的美元总价及套餐内容。具体面积与房价取决于房型。",
    "note": "酒店官方网页资料核查于2026年12月27日。对比为编辑判断，不代表已核实的排名与房态。"
  }
};
let lang=new URLSearchParams(location.search).get('lang')==='zh'?'zh':'en';
function render(){const t=copy[lang],n=lang==='zh'?1:0;document.documentElement.lang=n?'zh-CN':'en';document.title=t.title+' · Japan 2027';const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);
 for(const id of ['en','zh'])document.getElementById('lang-'+id).setAttribute('aria-pressed',String(lang===id));
 for(const x of document.querySelectorAll('[data-label]'))x.textContent=t[x.dataset.label]||'';
 for(const a of document.querySelectorAll('a[data-internal]')){const url=new URL(a.getAttribute('href'),location.href);url.searchParams.set('lang',lang);a.href=url.href;}
 const root=document.getElementById('hotel-cards');root.replaceChildren();
 for(const h of hotels){const card=document.createElement('article');card.className='card'+(h.id==='gate'?' preferred':'');card.id=h.id;
 const x=(tag,str,cls)=>{const e=document.createElement(tag);e.textContent=str;if(cls)e.className=cls;return e};
 card.append(x('p',h.type[n]+' · '+h.area[n],'status'),x('h2',h.name));const dl=x('dl');for(const [k,v] of [['label',h.fit[n]],['strength',h.strength[n]],['trade',h.trade[n]],['price',t.unknown]]){dl.append(x('dt',t[k]),x('dd',v));}card.append(dl);
 for(const [key,url]of [['source',h.url],['evidence',h.evidence]]){const a=x('a',t[key]+' ↗','resource');a.href=url;a.target='_blank';a.rel='noopener noreferrer';card.append(a,x('span','  '));}root.append(card);}
}
for(const id of ['en','zh'])document.getElementById('lang-'+id).addEventListener('click',()=>{lang=id;render()});render();
