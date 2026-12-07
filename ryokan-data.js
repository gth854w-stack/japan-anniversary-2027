'use strict';
const ryokanCandidates = [
  {
    "id": "mikawaya",
    "name": [
      "Mikawaya Ryokan",
      "三河屋旅馆"
    ],
    "status": [
      "Original candidate · unselected / unreserved",
      "原候选 · 未选定／未预订"
    ],
    "room": [
      "Open-air bath room: Main building; Annex; private villa type. All explicitly have outdoor baths; the villa specifies a garden hot-spring bath. Japanese-Western Suite (Annex) has an INDOOR onsen and does not qualify.",
      "须选本馆、别馆或独立别墅的「露天风吕付」客房；别墅注明庭园温泉露天浴池。别馆和洋套房只有室内温泉，不符合要求。"
    ],
    "together": [
      "Room occupancy supports two adults; simultaneous bathing capacity and screening are not specified. Confirm tub dimensions and use together for the exact room.",
      "客房可住两位成人，但未明确浴池同时容纳两人及遮挡情况。须核实具体客房浴池尺寸与共同使用。"
    ],
    "food": [
      "Official dinner is Japanese cuisine centered on nabe (hot pot); breakfast is a regional Japanese set. Meals are in the main-building restaurant. Café pizza is a separate lunch menu, not evidence that the included dinner is Westernized. However, the 2026 operator release calls its promotional dinner Japanese-Western kaiseki with lobster Thermidor. Your concern has a factual basis for that expired plan; request the current adult dinner menu.",
      "官方晚餐以日式火锅为主，早餐为当地食材日式定食，于本馆餐厅用餐。咖啡厅披萨属于另列的午餐，不能据此认定住宿晚餐西化；但2026年官方促销公告称晚餐为和洋会席，并有龙虾 Thermidor。对该过期套餐的西式元素担忧有事实依据；须索取现行成人晚餐菜单。"
    ],
    "second": [
      "Not verified. Request both nights’ sample menus and whether the hot-pot base and main dishes change.",
      "尚未核实。索取两晚示例菜单，确认火锅汤底与主菜是否变化。"
    ],
    "access": [
      "Kowakudani: official guide lists about 20 minutes by bus from Hakone-Yumoto to Horaien, then a short walk; Gora shuttle also listed. Confirm current timetable and bus operator/pass coverage.",
      "小涌谷：官方指从箱根汤本乘巴士约20分钟至蓬莱园，再步行；另列强罗接驳车。须核实班次、巴士公司及周游券适用范围。"
    ],
    "trade": [
      "Historic setting and several outdoor-bath categories. Main/annex ordinary rooms may have no bath; select the exact category. Restaurant dining offers less in-room privacy. No independent service-quality ranking is claimed.",
      "历史氛围与多种露天浴池房型。本馆／别馆普通房可能无浴池，须锁定房型；餐厅用餐私密性低于房内用餐。本页未作独立服务质量排名。"
    ],
    "price": [
      "Historical only: operator promotion from ¥26,400/person/night (two meals, consumption tax/service included; bathing tax extra), ended March 19, 2026. ¥52,800/couple/night is expired and not tied to a qualifying room. No current comparable outdoor-room rate verified.",
      "仅历史参考：运营商曾推出每人每晚¥26,400起（两餐、消费税与服务费已含，入汤税另计），已于2026年3月19日结束。双人每晚¥52,800为过期参考，未对应合格房型；未核实当前露天房价格。"
    ],
    "impact": [
      "Existing ¥120,000–¥220,000 two-night allowance is not a Mikawaya quote or outdoor-bath guarantee. Obtain a room-specific half-board quote.",
      "现有两晚¥120,000–¥220,000只是预算，并非三河屋报价或露天温泉保证。须取得指定房型含两餐报价。"
    ],
    "sources": [
      [
        "Rooms / 客房",
        "https://www.hakonekowakien-mikawaya.jp/en/room.html"
      ],
      [
        "Dining / 餐饮",
        "https://www.hakonekowakien-mikawaya.jp/en/cuisine.html"
      ],
      [
        "Access / 交通",
        "https://www.hakonekowakien-mikawaya.jp/en/access.html"
      ],
      [
        "Expired operator offer / 过期官方优惠",
        "https://www.fujita-kanko.co.jp/sub/wp-content/uploads/2026/02/2026_0224_mikawaya-2.pdf"
      ]
    ]
  },
  {
    "id": "yama",
    "name": [
      "Yama No Chaya",
      "山之茶屋"
    ],
    "status": [
      "Alternative · unselected / unreserved",
      "备选 · 未选定／未预订"
    ],
    "room": [
      "Tsukimidai Ajisai: 65 m², room-attached open-air hot-spring bath. Other specifically advertised outdoor rooms include Yama no Ichigo, Yama no Yube and Takenoko; do not book a generic Standard room.",
      "月见台 Ajisai（紫阳花）：65平方米，附露天温泉浴池。另有明确标示露天浴池的 Yama no Ichigo、Yama no Yube 及 Takenoko；不可用普通 Standard 房替代。"
    ],
    "together": [
      "Ajisai’s official booking description explicitly says its hot-spring outdoor bath is large enough for two guests. This is the clearest published two-person tub evidence here; confirm privacy and the same room for both nights.",
      "Ajisai 官方预订说明明确表示露天温泉浴池足够两位客人使用，是本页最明确的双人浴池证据；仍须确认遮挡私密性及两晚同房。"
    ],
    "food": [
      "Seasonal kaiseki; the FAQ explicitly limits substantial menu changes to preserve authenticity. Japanese breakfast. The cited Upgraded meal plan includes dinner and breakfast served in-room. Dietary flexibility is limited.",
      "时令怀石；官方常见问题明确为保持本真风味而限制大幅改菜。日式早餐。所引「Upgraded meal plan」含早晚餐，房内用餐；饮食调整弹性有限。"
    ],
    "second": [
      "Seasonal change is published; a distinct second-night menu is not verified. Ask for two different Japanese kaiseki dinners without switching to Western courses.",
      "已公布季节换菜，但未核实第二晚必定不同。须询问两晚不同的日式怀石，避免以西式套餐替代。"
    ],
    "access": [
      "Tonosawa near Hakone-Yumoto: official guide gives a 17-minute walk and limited shared shuttle. Hillside building has stairs and no elevator; luggage/taxi planning matters.",
      "塔之泽、近箱根汤本：官方指步行17分钟，另有有限班次共乘接驳。山坡木造建筑有楼梯、无电梯，须安排搬运行李或出租车。"
    ],
    "trade": [
      "Strongest explicit culinary-policy match (editorial assessment), with an intimate hillside setting. Limited dietary substitutions and stairs are meaningful tradeoffs; dinner arrival deadline is 6 PM.",
      "本页判断其料理政策与需求最契合，环境幽静。改菜限制与楼梯是实际取舍；含晚餐入住须于18:00前抵达。"
    ],
    "price": [
      "Official Upgraded meal listing displays Ajisai ¥67,715/person/night at two-person occupancy: ¥135,430/couple/night, breakfast/dinner and consumption tax included. Undated estimate, not April inventory; page also shows a sold-out notice unrelated to a verified April search. Confirm service charges and bathing tax.",
      "官方升级餐食页面显示 Ajisai 双人入住每人每晚¥67,715，即双人每晚¥135,430，含早晚餐与消费税。属于未指定日期估价，并非4月房态；页面亦有售罄提示，不能据此判断4月。须核实服务费与入汤税。"
    ],
    "impact": [
      "Repeating this undated one-night indicator twice gives ¥270,860, or ¥110,860 above the ¥160,000 central allowance before contingency. Illustration only; April 14 and 15 can price differently.",
      "若将此未定日期单晚参考价乘二，得¥270,860，较现有¥160,000中位预算多¥110,860（未加应急金）。仅示意；4月14、15日房价可能不同。"
    ],
    "sources": [
      [
        "Ajisai plan / 紫阳花套餐",
        "https://reserve.489ban.net/client/yamanochaya/4/detail/208692"
      ],
      [
        "Rooms / 客房",
        "https://luxury-ryokan.com/room/"
      ],
      [
        "Cuisine / 料理",
        "https://luxury-ryokan.com/cuisine/"
      ],
      [
        "FAQ / 常见问题",
        "https://luxury-ryokan.com/faq/"
      ],
      [
        "Access / 交通",
        "https://luxury-ryokan.com/access/"
      ]
    ]
  },
  {
    "id": "matsuzakaya",
    "name": [
      "Matsuzakaya Honten",
      "松坂屋本店"
    ],
    "status": [
      "Alternative · unselected / unreserved",
      "备选 · 未选定／未预订"
    ],
    "room": [
      "Ashibue (48.7 m², 1F), Himeshara (81.8 m², maisonette), Yamahoshi (75.2 m², maisonette): each lists an outdoor onsen and capacity two. Detached Senshintei (92.4 m²) and Gyokoso (74.9 m²) list indoor plus outdoor onsen.",
      "芦笛（48.7平方米、一楼）、姫沙罗（81.8平方米、复式）、山法师（75.2平方米、复式）均标明露天温泉、可住两人。独栋洗心亭（92.4平方米）与仰光荘（74.9平方米）均有室内及露天温泉。"
    ],
    "together": [
      "Two-person room capacity is not tub capacity. Confirm simultaneous two-adult soaking, screening and exact room assignment. Ashikariso’s page says specific-room requests require a phone inquiry. Matsukaze is shower-only and does not qualify.",
      "客房住两人不等于浴池容纳两人。须核实双人同时浸泡、遮挡与指定房间。芦刈荘页面指指定房间须电话询问；松风仅淋浴，不符合要求。"
    ],
    "food": [
      "Shukuba kaiseki follows eight traditional seasonal markers; Japanese traveler’s breakfast. Both meals at Restaurant En, not in-room. Its post-town interpretation is Japanese, but sample menus should settle your personal definition of authenticity.",
      "宿场会席随日本传统八节气换菜，另有日式旅人早餐。两餐均在「えん」餐厅，非房内用餐。料理以日式宿场文化为主题，是否符合个人本真标准仍宜看菜单。"
    ],
    "second": [
      "Not verified: eight seasonal menu changes do not guarantee consecutive-night variety. Ask for the second-night kaiseki and breakfast plan.",
      "尚未核实：八节气换菜并不保证连住两晚不同。须询问第二晚会席与早餐安排。"
    ],
    "access": [
      "Ashinoyu on Route 1; official guide places Lake Ashi about eight minutes away by car. Bus/taxi access requires checking the actual stop, timetable and pass coverage; a chauffeured transfer can be arranged at extra cost.",
      "芦之汤、国道1号旁；官方指驾车至芦之湖约8分钟。巴士／出租车须核实站点、班次与周游券适用；可安排额外付费专车。"
    ],
    "trade": [
      "Historic retreat with natural hot springs; maisonette rooms add stairs. Restaurant privacy varies by seating. Dinner drinks ceased being complimentary for new stays from October 1, 2026; lounge service is separate.",
      "历史旅馆与天然温泉；复式房有楼梯。餐厅私密性依座位而异。2026年10月1日起新入住的晚餐饮品收费，休息厅服务另列。"
    ],
    "price": [
      "Official undated standard half-board listing: Ashibue and Ashikariso outdoor maisonette from ¥107,800 per room/night for two, tax included, advance card payment. This is a starting indicator, not an April quote; confirm service/bathing tax and cancellation terms. Earlier ¥170,500 villa figure was not re-established and is not used.",
      "官方未定日期标准早晚餐套餐：芦笛及芦刈荘露天复式双人每房每晚¥107,800起，含税、信用卡预付。仅起价参考，非4月报价；须确认服务费、入汤税及取消条款。此前¥170,500别墅数字未重新核实，本页不采用。"
    ],
    "impact": [
      "Repeating ¥107,800 twice gives ¥215,600: ¥55,600 above the central allowance before contingency. A villa needs its own quote; it cannot be priced using this category’s indicator.",
      "¥107,800乘二为¥215,600，较中位预算多¥55,600（未加应急金）。独栋别墅须独立报价，不可套用此房型价格。"
    ],
    "sources": [
      [
        "Ashikariso rooms / 芦刈荘客房",
        "https://kinnotake-resorts.com/matsuzakayahonten/en/room/ashikariso"
      ],
      [
        "Detached rooms / 独栋客房",
        "https://kinnotake-resorts.com/matsuzakayahonten/en/room/hanare/"
      ],
      [
        "Cuisine / 料理",
        "https://kinnotake-resorts.com/matsuzakayahonten/cuisine/"
      ],
      [
        "FAQ / 常见问题",
        "https://kinnotake-resorts.com/matsuzakayahonten/faq/"
      ],
      [
        "Published plans / 公开套餐",
        "https://kinnotake-resorts.com/matsuzakayahonten/room_d_search/?roomTypeCode=3"
      ],
      [
        "Access / 交通",
        "https://kinnotake-resorts.com/matsuzakayahonten/en/access/"
      ]
    ]
  },
  {
    "id": "gora",
    "name": [
      "Gōra Kadan",
      "强罗花坛"
    ],
    "status": [
      "Alternative · unselected / unreserved",
      "备选 · 未选定／未预订"
    ],
    "room": [
      "Aoi: 89 m² room plus 114 m² terrace/garden, outdoor rock bath with garden shower, capacity 1–5. Fuji / Ume are also explicitly outdoor-bath suites. Panoramic indoor baths, balcony-only and Jacuzzi categories are not substitutes.",
      "葵：客房89平方米、露台／庭园114平方米，庭园露天岩浴池及淋浴，住1–5人。藤／梅亦明确为露天浴池套房。景观室内浴池、仅阳台或按摩浴缸房型不可替代。"
    ],
    "together": [
      "Outdoor room-bath classification is verified, but no explicit two-adult tub capacity was found. Ask for dimensions and private simultaneous use; a reservable shared private bath is not the room bath.",
      "已核实客房露天浴池类别，但未找到明确双人浴池容量。须询问尺寸及两人同时私密使用；另行预约的包场浴池不等于客房浴池。"
    ],
    "food": [
      "Traditional kaiseki emphasizes seasonal seafood, vegetables and some meat, changing monthly. Meals generally in-room, with restaurant fallback. Japanese or Western breakfast is offered: request Japanese. Dietary alternatives do not establish that the standard kaiseki is Westernized.",
      "传统怀石着重时令海鲜、蔬菜及部分肉类，按月换菜。通常房内用餐，必要时改餐厅。早餐可选日式或西式，应注明日式；提供饮食替代选项并不证明标准怀石已西化。"
    ],
    "second": [
      "Not verified in the current FAQ or room page. The earlier claim of guaranteed different nightly menus is not established here; monthly change alone is insufficient. Obtain written confirmation for April 14 and 15.",
      "现行常见问题与客房页面未核实。此前关于每晚必换菜单的说法在此未获证实；按月换菜不足以保证两晚不同。须取得4月14、15日书面确认。"
    ],
    "access": [
      "Gora: complimentary station shuttle on calling after arrival; FAQ estimates pickup in about five minutes. Useful access to Gora transport; reconfirm connections from Odawara and luggage handling.",
      "强罗：抵站后电话联系可免费接驳，官方预计约5分钟来接。便于使用强罗交通，仍须核实小田原转乘与行李安排。"
    ],
    "trade": [
      "Luxury setting with spa and pool facilities; likely the largest splurge is an editorial expectation, not a verified price ranking. Dinner starts at 6 or 7 PM. No fully wheelchair-accessible rooms per FAQ.",
      "豪华环境，附水疗与泳池；可能最昂贵仅为本页判断，非已核实价格排名。晚餐18:00或19:00开始；官方指无完全无障碍客房。"
    ],
    "price": [
      "No numeric current rate for Aoi / Fuji / Ume was verified in accessible official material. Use official reservations for a dated two-night half-board quote; day-use bath prices and standard-room prices are not comparable.",
      "可访问官方资料未核实葵／藤／梅当前数字房价。应向官方索取指定日期两晚含早晚餐报价；日归浴池价与普通客房价不可比较。"
    ],
    "impact": [
      "Unknown until a qualifying suite quote arrives. Do not assume the existing maximum ¥220,000 covers two nights here. No fabricated luxury range is substituted.",
      "合格套房报价取得前影响未知。不可假定原最高¥220,000足够两晚，本页不编造豪华房价格区间。"
    ],
    "sources": [
      [
        "Aoi / 葵",
        "https://www.gorakadan.com/hakone/rooms/aoi/?lang=en"
      ],
      [
        "Fuji / Ume · 藤／梅",
        "https://www.gorakadan.com/hakone/rooms/with-open-air-bath-fuji-ume/?lang=en"
      ],
      [
        "FAQ / 常见问题",
        "https://www.gorakadan.com/hakone/faq/?lang=en"
      ],
      [
        "Official reservations / 官方预订",
        "https://www.gorakadan.com/hakone/reservation/"
      ]
    ]
  }
];
