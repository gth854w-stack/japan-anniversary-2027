'use strict';
// PUBLIC task completion only. Never enter private booking identifiers, identities,
// receipts, passwords, or full confirmation text. Preserve B/T/P reference IDs.
const TRIP_TASK_GROUPS=[
  {
    "id": "bookings",
    "title": [
      "Bookings and entry",
      "预订与入境手续"
    ],
    "subtitle": [
      "Confirm travel services and entry eligibility for both travelers.",
      "确认两位旅客的各项服务预订及入境资格。"
    ],
    "items": [
      {
        "id": "flight-in",
        "en": "Book international inbound flights and confirm arrival airport/time",
        "zh": "预订赴日本国际航班并核实抵达机场及时间",
        "note": [
          "The April 19 Kyoto hotel dates are selected; flights are not yet recorded.",
          "京都酒店入住日期已确定，但航班仍未确认。"
        ],
        "ref": "B01",
        "done": false
      },
      {
        "id": "flight-out",
        "en": "Book departure flights compatible with the April 27 Hakone checkout",
        "zh": "预订与4月27日箱根退房衔接的返程航班",
        "ref": "B02",
        "done": false
      },
      {
        "id": "hotel-kyoto",
        "en": "Kyoto hotel — The Gate Hotel, April 19–25 (booked)",
        "zh": "京都酒店 — The Gate Hotel，4月19—25日（已预订）",
        "note": [
          "Lodging selected April 19–25; do not put confirmation numbers on this public page.",
          "酒店日期为4月19—25日；勿在公开页面填写确认号码。"
        ],
        "ref": "B03",
        "done": true
      },
      {
        "id": "hotel-hakone",
        "en": "Hakone ryokan — Gōra Kadan, April 25–27 (booked)",
        "zh": "箱根旅馆 — 强罗花坛，4月25—27日（已预订）",
        "note": [
          "Hakone segment April 25–27; keep room and payment details private.",
          "箱根段4月25—27日；房型及付款信息仅存私人记录。"
        ],
        "ref": "B04",
        "done": true
      },
      {
        "id": "sushi",
        "en": "Book Suiren sushi class for April 20, subject to offered session",
        "zh": "确认并预订4月20日 Suiren 寿司课程（以实际开课为准）",
        "ref": "B05",
        "done": false
      },
      {
        "id": "tea",
        "en": "Book Tōka-an tea ceremony in Uji, target April 22",
        "zh": "预订宇治桃花庵茶道，目标日期4月22日",
        "ref": "B06",
        "done": false
      },
      {
        "id": "dinner",
        "en": "Reserve Mouriya Gion commemorative dinner, target April 24",
        "zh": "预订 Mouriya Gion 纪念晚餐，目标日期4月24日",
        "ref": "B07",
        "done": false
      },
      {
        "id": "rail",
        "en": "Plan Kyoto → Odawara Shinkansen for April 25 and buy tickets when available",
        "zh": "规划4月25日京都至小田原新干线并在开放预售后购票",
        "ref": "B08",
        "done": false
      },
      {
        "id": "transfer",
        "en": "Arrange Odawara → Gōra Kadan transfer and confirm pickup details privately",
        "zh": "安排小田原至强罗花坛接驳并私下核对接车信息",
        "ref": "B09",
        "done": false
      },
      {
        "id": "visa-check",
        "en": "Verify visa requirements separately for each traveler's passport nationality",
        "zh": "根据两位旅客各自的护照国籍核实日本签证要求",
        "note": [
          "Do not assume U.S. residency means visa exemption. See Japan MOFA.",
          "不能以在美国居住推定免签。请查看日本外务省资料。"
        ],
        "url": "https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html",
        "link": [
          "Official visa-exemption list ↗",
          "日本外务省免签国家列表 ↗"
        ],
        "ref": "B10",
        "done": false
      },
      {
        "id": "visa-apply",
        "en": "If a visa is required, apply and receive it before departure (or mark N/A)",
        "zh": "如需签证，提前申请并取得（如免签则标记不适用）",
        "url": "https://www.mofa.go.jp/j_info/visit/visa/index.html",
        "link": [
          "Official visa instructions ↗",
          "官方签证申请说明 ↗"
        ],
        "ref": "B11",
        "done": false
      }
    ]
  },
  {
    "id": "pretrip",
    "title": [
      "Other pre-trip tasks",
      "其他行前任务"
    ],
    "subtitle": [
      "Documents, logistics, connectivity and health preparation.",
      "证件、交通、通信及健康准备。"
    ],
    "items": [
      {
        "id": "passport",
        "en": "Check each passport's validity and any transit-country requirements",
        "zh": "检查两人护照有效期及途经国入境要求",
        "ref": "T01",
        "done": false
      },
      {
        "id": "arrival",
        "en": "Complete applicable Japan arrival and customs steps using Visit Japan Web",
        "zh": "通过 Visit Japan Web 完成适用的入境与海关手续",
        "url": "https://services.digital.go.jp/en/visit-japan-web",
        "link": [
          "Official Visit Japan Web guide ↗",
          "Visit Japan Web 官方指南 ↗"
        ],
        "ref": "T02",
        "done": false
      },
      {
        "id": "insurance",
        "en": "Review travel medical and cancellation insurance coverage",
        "zh": "核对旅行医疗及取消行程保险保障",
        "ref": "T03",
        "done": false
      },
      {
        "id": "payment",
        "en": "Confirm cards work in Japan; plan cash and ATM access",
        "zh": "确认银行卡可在日本使用，安排现金与 ATM 取款",
        "ref": "T04",
        "done": false
      },
      {
        "id": "phone",
        "en": "Arrange an eSIM, roaming or other mobile data option",
        "zh": "准备 eSIM、漫游或其他移动网络方案",
        "ref": "T05",
        "done": false
      },
      {
        "id": "apps",
        "en": "Download offline Kyoto/Hakone maps, rail guides and translation tools",
        "zh": "下载京都、箱根离线地图、铁路信息及翻译工具",
        "ref": "T06",
        "done": false
      },
      {
        "id": "transport",
        "en": "Plan KIX → The Gate Kyoto and Hakone → departure airport transfers",
        "zh": "规划关西机场至 The Gate、箱根至离境机场的交通",
        "ref": "T07",
        "done": false
      },
      {
        "id": "luggage",
        "en": "Decide whether to forward luggage from Kyoto to Hakone / airport",
        "zh": "决定是否将行李从京都寄往箱根或机场",
        "ref": "T08",
        "done": false
      },
      {
        "id": "diet",
        "en": "Verify dietary needs, breakfast arrangements and Gōra Kadan dinner schedule",
        "zh": "核对饮食需求、早餐安排及强罗花坛晚餐时间",
        "ref": "T09",
        "done": false
      },
      {
        "id": "backup",
        "en": "Save confirmations, emergency contacts and insurance documents in a secure offline folder",
        "zh": "在安全离线文件夹保存预订凭证、紧急联系人及保险资料",
        "ref": "T10",
        "done": false
      },
      {
        "id": "weather",
        "en": "Check Kyoto and Hakone forecasts shortly before packing",
        "zh": "出发前查看京都及箱根天气预报",
        "ref": "T11",
        "done": false
      },
      {
        "id": "alerts",
        "en": "Check current travel advisories and any transportation disruptions",
        "zh": "查看最新旅行提示与可能的交通中断",
        "ref": "T12",
        "done": false
      }
    ]
  },
  {
    "id": "packing",
    "title": [
      "Packing checklist",
      "行李清单"
    ],
    "subtitle": [
      "Practical late-April layers for Kyoto sightseeing and cooler Hakone evenings.",
      "适合四月下旬京都观光与箱根凉爽夜晚的行李准备。"
    ],
    "items": [
      {
        "id": "docs",
        "en": "Passports, travel documents and secure offline copies",
        "zh": "护照、旅行证件及安全保存的离线副本",
        "ref": "P01",
        "done": false
      },
      {
        "id": "wallet",
        "en": "Payment cards and some Japanese yen in cash",
        "zh": "银行卡及少量日元现金",
        "ref": "P02",
        "done": false
      },
      {
        "id": "phone-pack",
        "en": "Phone, charging cable, power bank and appropriate plug adapter",
        "zh": "手机、充电线、移动电源及合适的插头转换器",
        "ref": "P03",
        "done": false
      },
      {
        "id": "shoes",
        "en": "Comfortable walking shoes with good grip",
        "zh": "防滑、适合长时间步行的鞋",
        "ref": "P04",
        "done": false
      },
      {
        "id": "layers",
        "en": "Light layers, long sleeves and a warmer outer layer for Hakone",
        "zh": "轻便分层衣物、长袖及适合箱根的保暖外套",
        "ref": "P05",
        "done": false
      },
      {
        "id": "rain",
        "en": "Compact umbrella or lightweight rain jacket",
        "zh": "折叠伞或轻便防雨外套",
        "ref": "P06",
        "done": false
      },
      {
        "id": "socks",
        "en": "Enough comfortable socks and underwear; plan laundry",
        "zh": "充足的舒适袜子和内衣，并安排洗衣",
        "ref": "P07",
        "done": false
      },
      {
        "id": "dinner-clothes",
        "en": "Neat, comfortable outfit for the celebratory dinner",
        "zh": "适合纪念晚餐的整洁舒适服装",
        "ref": "P08",
        "done": false
      },
      {
        "id": "daybag",
        "en": "Small daypack or crossbody bag",
        "zh": "小背包或斜挎包",
        "ref": "P09",
        "done": false
      },
      {
        "id": "meds",
        "en": "Regular medications, prescriptions where needed and small first-aid supplies",
        "zh": "常用药、需要时的处方及小型急救用品",
        "ref": "P10",
        "done": false
      },
      {
        "id": "toiletries",
        "en": "Personal toiletries and skincare essentials",
        "zh": "个人洗漱与护肤用品",
        "ref": "P11",
        "done": false
      },
      {
        "id": "sun",
        "en": "Sunscreen and sunglasses",
        "zh": "防晒霜及太阳镜",
        "ref": "P12",
        "done": false
      },
      {
        "id": "onsen",
        "en": "Any personal onsen/relaxation essentials (verify ryokan amenities first)",
        "zh": "温泉及休息用品（先核对旅馆提供的设施）",
        "ref": "P13",
        "done": false
      },
      {
        "id": "bags",
        "en": "Foldable shopping bag and separate bag for wet items",
        "zh": "折叠购物袋及装湿物品的收纳袋",
        "ref": "P14",
        "done": false
      },
      {
        "id": "space",
        "en": "Leave suitcase space for souvenirs",
        "zh": "为纪念品预留行李箱空间",
        "ref": "P15",
        "done": false
      }
    ]
  }
];
function renderTripTaskStatus(language){
 const root=document.getElementById('tripTaskLists');if(!root)return;
 const n=language==='zh'?1:0;root.replaceChildren();
 for(const group of TRIP_TASK_GROUPS){
  const section=document.createElement('section');section.className='checklist-pane';section.setAttribute('aria-labelledby','tasks-'+group.id);
  const heading=document.createElement('h3');heading.id='tasks-'+group.id;heading.textContent=group.title[n];
  const done=group.items.filter(x=>x.done).length;
  const count=document.createElement('p');count.className='task-count';count.textContent=language==='zh'?done+' / '+group.items.length+' 已完成':done+' / '+group.items.length+' complete';
  const list=document.createElement('ol');list.className='task-status-list';
  for(const item of group.items){
   const li=document.createElement('li');li.id='task-'+item.ref;li.className='task-status-row'+(item.done?' task-done':'');
   const status=document.createElement('input');status.type='checkbox';status.checked=!!item.done;status.disabled=true;status.setAttribute('aria-label',item.ref+' — '+(item.done?(language==='zh'?'已完成':'complete'):(language==='zh'?'未完成':'not complete')));
   const reference=document.createElement('strong');reference.className='task-ref';reference.textContent=item.ref;
   const detail=document.createElement('div');detail.className='task-body';
   const desc=document.createElement('span');desc.textContent=item[language==='zh'?'zh':'en'];detail.append(desc);
   if(item.note){const note=document.createElement('small');note.textContent=item.note[n];detail.append(note);}
   if(item.url){const a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=item.link[n];detail.append(a);}
   li.append(status,reference,detail);list.append(li);
  }
  section.append(heading,count,list);root.append(section);
 }
 const total=TRIP_TASK_GROUPS.reduce((n,g)=>n+g.items.length,0),done=TRIP_TASK_GROUPS.reduce((n,g)=>n+g.items.filter(i=>i.done).length,0);
 document.getElementById('tripTaskSummary').textContent=language==='zh'?done+' / '+total+' 已完成':done+' / '+total+' complete';
}
window.renderTripTaskStatus=renderTripTaskStatus;
renderTripTaskStatus(document.documentElement.lang==='zh-CN'?'zh':'en');
