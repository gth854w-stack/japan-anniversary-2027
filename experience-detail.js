'use strict';
// Separate category pages share a single renderer; only approved tea/wagyu research retained.
const experienceData={
  "tea": {
    "id": "tea",
    "question": "Q1",
    "title": [
      "Tea ceremony",
      "茶道"
    ],
    "intro": [
      "Approved Q1 = B: Tōka-an in Uji, provisionally paired with Byōdō-in on Thursday April 22. Exact package and English support still need confirmation.",
      "已批准 Q1 = B：宇治桃花庵，暂定4月22日周四与平等院结合。具体套餐与英语支持仍需核实。"
    ],
    "candidates": [
      {
        "id": "camellia",
        "state": "former",
        "option": "A",
        "origin": "current",
        "name": [
          "Camellia Flower",
          "Camellia Flower 茶屋"
        ],
        "url": "https://tea-kyoto.com/flower-general-information",
        "pros": [
          "English-friendly introduction in a convenient Kyoto location.",
          "英语友好，位于京都，交通方便，适合初次接触茶道。"
        ],
        "cons": [
          "Around 45 minutes; an introductory visitor format rather than extended study. Upstairs tea rooms may require access arrangements.",
          "约45分钟，属于面向游客的入门体验，并非深入学习。楼上茶室可能需要提前安排无障碍通行。"
        ],
        "fit": [
          "Historical comparison only; Tōka-an is now preferred. Verify dates and access needs if revisiting this alternative.",
          "仅作历史比较；现首选桃花庵。如重新考虑此备选，须核实日期与通行需求。"
        ]
      },
      {
        "id": "tokaan",
        "state": "preferred",
        "option": "B",
        "origin": "traveler",
        "name": [
          "Tōka-an",
          "Tōka-an 桃花庵"
        ],
        "url": "https://tokaan.net/",
        "pros": [
          "Reservation-based small-group Uji cultural experience; advertised premium tea and private-session atmosphere may suit an anniversary.",
          "宇治的小团预约制文化体验；宣传中的优质茶品与私享氛围可能适合周年纪念。"
        ],
        "cons": [
          "Potentially higher cost. Tea-school credentials, exact private program, language and April 2027 availability need verification.",
          "费用可能较高。茶道流派资历、具体私享项目、语言服务及2027年4月名额均待核实。"
        ],
        "fit": [
          "Traveler-suggested and now preferred for Uji tea; not reserved. Confirm the package, instructor, English support, price and April availability.",
          "旅行者提出、现为宇治茶道首选，尚未预订。核实套餐、主持者、英语支持、价格与4月名额。"
        ]
      },
      {
        "id": "taihoan",
        "option": "C",
        "origin": "traveler",
        "name": [
          "Taihoan",
          "Taihoan 对凤庵"
        ],
        "url": "https://kyoto-uji-kankou.or.jp/taihoan-en.html",
        "pros": [
          "Municipal Uji tea house with traditional tea service and a comparatively modest entry option.",
          "宇治市营茶室，提供传统茶礼，并有相对实惠的入门选择。"
        ],
        "cons": [
          "Spoken English support and explanatory depth are uncertain; the experience varies by tea-service option.",
          "英语口头服务与讲解深度尚不确定；体验内容取决于所选茶礼项目。"
        ],
        "fit": [
          "Consider for a traditional municipal setting and value, after checking language and reservation requirements.",
          "若重视市营传统茶室环境与性价比，可在核实语言及预约要求后考虑。"
        ]
      }
    ]
  },
  "wagyu": {
    "id": "wagyu",
    "question": "Q4",
    "title": [
      "Wagyu",
      "和牛"
    ],
    "intro": [
      "Approved Q4 = B: Mouriya Gion is the preferred commemorative dinner on Saturday April 24, not a reservation. A cooking class is a different experience.",
      "已批准 Q4 = B：首选4月24日周六 Mouriya Gion 纪念晚餐，并非已预订。料理课属于不同类型的体验。"
    ],
    "candidates": [
      {
        "id": "kosa",
        "state": "former",
        "option": "A",
        "origin": "current",
        "name": [
          "Kōsa",
          "Kōsa 京都餐厅"
        ],
        "url": "https://www.kosakyoto.com/",
        "pros": [
          "Comfortable modern anniversary-dinner setting, with wagyu options on the published menu.",
          "现代舒适的周年晚餐环境，公开菜单列有和牛选择。"
        ],
        "cons": [
          "Less focused on a specialist chef counter; a dining experience rather than cooking instruction.",
          "较少聚焦专业厨师吧台体验；属于用餐，并非烹饪教学。"
        ],
        "fit": [
          "Historical dinner alternative. Mouriya Gion is now preferred; no old Kōsa quote is used for the new dinner.",
          "历史晚餐备选，现首选 Mouriya Gion；新晚餐不沿用 Kōsa 的旧报价。"
        ]
      },
      {
        "id": "mouriya",
        "state": "preferred",
        "option": "B",
        "origin": "researched",
        "name": [
          "Mouriya Gion",
          "Mouriya Gion 祇园莫利亚"
        ],
        "url": "https://www.mouriya.co.jp/en/gion",
        "pros": [
          "Kobe-beef specialist with counter seating and chef-led teppanyaki.",
          "专门经营神户牛肉，设有吧台座位，可观看厨师铁板烧。"
        ],
        "cons": [
          "Premium cost; guests watch and dine rather than cook hands-on.",
          "费用较高；客人观看与用餐，并非亲自烹饪。"
        ],
        "fit": [
          "Preferred April 24 commemorative dinner, not reserved. Confirm the exact beef course, April price and availability; this is dining, not a cooking class.",
          "首选4月24日纪念晚餐，尚未预订。核实具体牛肉套餐、4月价格与名额；属于用餐，并非料理课。"
        ]
      },
      {
        "id": "misono",
        "option": "C",
        "origin": "researched",
        "name": [
          "Steak Misono Kyoto",
          "Steak Misono 京都御园"
        ],
        "url": "https://misono.org/en/shop/kyoto/menu/",
        "pros": [
          "Established teppanyaki tradition and an opportunity for chef interaction over a steak dinner.",
          "具有悠久铁板烧传统，可在牛排晚餐中与厨师互动。"
        ],
        "cons": [
          "A classical steak dinner rather than hands-on instruction.",
          "属于经典牛排晚餐，并非动手教学。"
        ],
        "fit": [
          "An alternative dining style to investigate; verify the exact course, counter seating and availability.",
          "可进一步了解的用餐风格备选；核实具体套餐、吧台座位与名额。"
        ]
      },
      {
        "id": "green-cuisine",
        "option": "D",
        "origin": "researched",
        "different": true,
        "name": [
          "Kyoto Green Cuisine",
          "Kyoto Green Cuisine 京都料理课"
        ],
        "url": "https://www.kyotogreencuisine.jp/traditional-cooking-class-kyoto/",
        "pros": [
          "Private hands-on cooking; the advertised menus include wagyu sushi.",
          "私享动手料理课；宣传菜单包含和牛寿司。"
        ],
        "cons": [
          "A different experience: not a premium wagyu steak dinner or a teppanyaki class. Menu details and dietary wording need clarification.",
          "属于不同体验：并非高级和牛牛排晚餐或铁板烧课。菜单细节与饮食说明需澄清。"
        ],
        "fit": [
          "Historical cooking alternative only. Kyoto Green Cuisine is the same team as Satoru & Akiko (Sushi-only E), not another separate sushi candidate; confirm the exact menu.",
          "仅为历史料理备选。Kyoto Green Cuisine 与 Satoru、Akiko（寿司专项 E）为同一团队，不另算一个寿司候选；具体菜单需确认。"
        ]
      }
    ]
  }
};
const detailCopy={
  "en": {
    "back": "← Back to itinerary",
    "hub": "All options",
    "kicker": "APRIL 2027 · HISTORICAL RESEARCH",
    "caution": "Preferred, not reserved. Dates, current prices, language support and provider availability require direct confirmation. Historical research is not an April 2027 quotation.",
    "title": {
      "tea": "Tea ceremony options",
      "wagyu": "Wagyu dinner options"
    },
    "current": "Originally proposed by ChatGPT",
    "traveler": "Suggested by travelers",
    "researched": "Researched alternative",
    "preferred": "Preferred · not booked",
    "former": "Historical · not selected",
    "alternative": "Alternative · not selected",
    "removed": "No longer planned",
    "different": "Different kind of experience",
    "pros": "What stands out",
    "cons": "Limitations",
    "fit": "Booking checks",
    "provider": "Official source / listing ↗",
    "checked": "Original research reviewed Nov 17, 2026; late-April sequence updated Dec 2026. Confirm before booking.",
    "source": "Official page / source",
    "nav": "Options and navigation"
  },
  "zh": {
    "back": "← 返回行程",
    "hub": "全部选项",
    "kicker": "2027年4月 · 历史研究",
    "caution": "首选尚未预订。具体日期、现价、语言及名额须向供应商核实。历史研究并非2027年4月的报价。",
    "title": {
      "tea": "茶道体验选项",
      "wagyu": "和牛晚餐选项"
    },
    "current": "最初由 ChatGPT 提议",
    "traveler": "旅行者提议",
    "researched": "研究备选",
    "preferred": "首选 · 尚未预订",
    "former": "历史备选 · 未选",
    "alternative": "备选 · 未选",
    "removed": "已取消",
    "different": "不同体验类型",
    "pros": "优势",
    "cons": "限制",
    "fit": "预订前核实",
    "provider": "官方来源／活动页面 ↗",
    "checked": "原研究核查于2026年11月17日；4月下旬计划更新于2026年12月。请预订前核实。",
    "source": "官方页面／来源",
    "nav": "选项与导航"
  }
};
let language=new URLSearchParams(location.search).get('lang')==='zh'?'zh':'en';
const key=document.body.dataset.category;
function draw(){const t=detailCopy[language],c=experienceData[key],n=language==='zh'?1:0;if(!c)return;
 document.documentElement.lang=n?'zh-CN':'en';document.title=t.title[key]+' · Japan 2027';
 const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u);
 for(const id of ['en','zh'])document.getElementById('lang-'+id).setAttribute('aria-pressed',String(id===language));
 for(const x of document.querySelectorAll('[data-label]')){const k=x.dataset.label;x.textContent=k==='title'?t.title[key]:k==='intro'?c.intro[n]:t[k]||'';}
 for(const a of document.querySelectorAll('a[data-internal]')){const u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('lang',language);a.href=u.href;}
 const root=document.getElementById('candidate-cards');root.replaceChildren();
 for(const v of c.candidates){const card=document.createElement('article');card.className='card '+(v.state==='preferred'?'preferred':'');card.id=v.id;card.dataset.candidate=v.id;const e=(tag,txt,cl)=>{const x=document.createElement(tag);x.textContent=txt;if(cl)x.className=cl;return x;};
 card.append(e('p',c.question+' = '+v.option,'option-code'),e('p',t[v.state||'alternative']+' · '+t[v.origin] + (v.different?' · '+t.different:''),'status'),e('h2',v.name[n]));
 const d=e('dl');for(const k of ['pros','cons','fit']){d.append(e('dt',t[k]),e('dd',v[k][n]));}card.append(d);
 const a=e('a',t.provider,'resource');a.href=v.url;a.target='_blank';a.rel='noopener noreferrer';card.append(a);root.append(card);}
}
for(const id of ['en','zh'])document.getElementById('lang-'+id).addEventListener('click',()=>{language=id;draw()});draw();
