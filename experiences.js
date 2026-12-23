'use strict';

// Comparison data is independent of index.html. No choices or votes are saved here.
const copy = {
  en: {
    skip: 'Skip to comparison', back: '← Back to the itinerary', kicker: 'JAPAN · APRIL 2027 · FOR DISCUSSION',
    title: 'Experience comparison',
    intro: 'Late-April plan: Tōka-an tea in Uji and the commemorative Mouriya Gion dinner are preferred, not reserved. The separate matcha workshop is removed. Kyoto Japanese Food Studio / Miyagawacho Suiren (Sushi-only D) is now preferred, not reserved.',
    caution: 'Status and origin are separate: the origin chips preserve who first proposed each option. Historical candidates are retained for reference. These experience sessions and their April 2027 availability remain unconfirmed.',
    current: 'Originally proposed by ChatGPT', traveler: 'Suggested by travelers (wife/user)', researched: 'New ChatGPT-researched alternative',
    preferred: 'Preferred in approved plan · not reserved', former: 'Previous choice · no longer recommended', removed: 'Separate workshop removed · not planned', alternative: 'Historical alternative · unselected',
    different: 'Different type of experience', pros: 'Pros', cons: 'Cons / limitations', fit: 'Fit / what to verify',
    provider: 'Official provider / source ↗', listing: 'Klook listing / source ↗',
    checked: 'Original comparison research: November 17, 2026. Scheduling follows the sanitized late-April replan in issue #11; earlier supplier research retains its own dates; current sushi evidence is on the linked sushi-only page. No April 2027 booking is confirmed and no authenticity scores are assigned.',
    sourceDate: 'Source checked: 2026-11-17 · 2027 availability unconfirmed',
    answerNav: 'How to reply', answerKicker: 'SEND A SHORT LIST', answerTitle: 'Share your choices by message',
    answerIntro: 'Tea, matcha, wagyu and sushi preferences are recorded below. Suiren is preferred as Sushi-only D, not reserved. Use the six-candidate page to discuss the choice or suggest an alternative; codes identify experiences, and historical Q3 entries remain for reference.',
    answerHint: 'Preferences recorded · all unreserved:',
    replyWith: 'Reply with', undecided: '? = undecided',
    sushiLink: 'Review six sushi classes · Suiren D preferred ↗', decision: 'Approved decision', historical: 'Historical', languageLabel: 'Comparison language', navLabel: 'Comparison categories'
  },
  zh: {
    skip: '跳至体验比较', back: '← 返回原行程', kicker: '日本 · 2027年4月 · 讨论参考',
    title: '体验比较',
    intro: '4月下旬计划：首选宇治桃花庵茶道与 Mouriya Gion 纪念晚餐，均未预订；已取消单独抹茶课。现首选 Kyoto Japanese Food Studio／宫川町水簾（寿司专项 D），尚未预订。',
    caution: '计划状态与提议来源分开标示：来源标签保留最初由谁提出，旧候选保留作参考。这些体验的2027年4月场次与名额仍未确认。',
    current: '最初由 ChatGPT 提出', traveler: '旅行者提出（妻子／用户）', researched: 'ChatGPT 新研究的备选',
    preferred: '批准计划中的首选 · 尚未预订', former: '原选择 · 不再推荐', removed: '已取消单独工作坊 · 不在计划中', alternative: '历史备选 · 尚未选定',
    different: '不同类型的体验', pros: '优点', cons: '缺点／限制', fit: '适合方向／待核实事项',
    provider: '官方主办方／资料 ↗', listing: 'Klook 活动页面／资料 ↗',
    checked: '原比较资料核查：2026年11月17日。行程按议题 #11 去敏的4月下旬计划重排，原供应商研究保留各自日期；最新寿司证据见链接的寿司专项页。未确认任何2027年4月预订，也不对“正宗程度”评分。',
    sourceDate: '资料核查：2026-11-17 · 2027年名额未确认',
    answerNav: '如何回复', answerKicker: '发送简短答案', answerTitle: '通过消息分享你的选择',
    answerIntro: '下方记录已批准的茶道、抹茶、和牛及寿司偏好。首选寿司专项 D（Suiren），尚未预订。可用六候选页面讨论或提出其他建议；代码仅标识体验，历史 Q3 条目保留作参考。',
    answerHint: '已记录偏好 · 均未预订：',
    replyWith: '回复格式', undecided: '? = 尚未决定',
    sushiLink: '查看六个寿司课候选 · 首选 Suiren D ↗', decision: '批准决定', historical: '历史', languageLabel: '比较页面语言', navLabel: '体验比较类别'
  }
};

// Each candidate has bilingual name, pros, cons and a cautious fit assessment.
const categories = [
  {
    id: 'tea', question: 'Q1', title: ['Tea ceremony', '茶道'],
    intro: ['Approved Q1 = B: Tōka-an in Uji, provisionally paired with Byōdō-in on Thursday April 22. Exact package and English support still need confirmation.', '已批准 Q1 = B：宇治桃花庵，暂定4月22日周四与平等院结合。具体套餐与英语支持仍需核实。'],
    candidates: [
      { id: 'camellia', state: 'former', option: 'A', origin: 'current', name: ['Camellia Flower', 'Camellia Flower 茶屋'], url: 'https://tea-kyoto.com/flower-general-information',
        pros: ['English-friendly introduction in a convenient Kyoto location.', '英语友好，位于京都，交通方便，适合初次接触茶道。'],
        cons: ['Around 45 minutes; an introductory visitor format rather than extended study. Upstairs tea rooms may require access arrangements.', '约45分钟，属于面向游客的入门体验，并非深入学习。楼上茶室可能需要提前安排无障碍通行。'],
        fit: ['Historical comparison only; Tōka-an is now preferred. Verify dates and access needs if revisiting this alternative.', '仅作历史比较；现首选桃花庵。如重新考虑此备选，须核实日期与通行需求。'] },
      { id: 'tokaan', state: 'preferred', option: 'B', origin: 'traveler', name: ['Tōka-an', 'Tōka-an 桃花庵'], url: 'https://tokaan.net/',
        pros: ['Reservation-based small-group Uji cultural experience; advertised premium tea and private-session atmosphere may suit an anniversary.', '宇治的小团预约制文化体验；宣传中的优质茶品与私享氛围可能适合周年纪念。'],
        cons: ['Potentially higher cost. Tea-school credentials, exact private program, language and April 2027 availability need verification.', '费用可能较高。茶道流派资历、具体私享项目、语言服务及2027年4月名额均待核实。'],
        fit: ['Traveler-suggested and now preferred for Uji tea; not reserved. Confirm the package, instructor, English support, price and April availability.', '旅行者提出、现为宇治茶道首选，尚未预订。核实套餐、主持者、英语支持、价格与4月名额。'] },
      { id: 'taihoan', option: 'C', origin: 'traveler', name: ['Taihoan', 'Taihoan 对凤庵'], url: 'https://kyoto-uji-kankou.or.jp/taihoan-en.html',
        pros: ['Municipal Uji tea house with traditional tea service and a comparatively modest entry option.', '宇治市营茶室，提供传统茶礼，并有相对实惠的入门选择。'],
        cons: ['Spoken English support and explanatory depth are uncertain; the experience varies by tea-service option.', '英语口头服务与讲解深度尚不确定；体验内容取决于所选茶礼项目。'],
        fit: ['Consider for a traditional municipal setting and value, after checking language and reservation requirements.', '若重视市营传统茶室环境与性价比，可在核实语言及预约要求后考虑。'] }
    ]
  },
  {
    id: 'matcha', question: 'Q2', title: ['Matcha & tea production', '抹茶与制茶'],
    intro: ['Approved Q2 decision: no separate matcha workshop. The candidates below are historical only; no Fukujuen course is selected. Uji tea shops and ceremony tea tasting remain. Stone milling is not a full leaf-to-powder process; CHA Park covers sencha.', '已批准 Q2 决定：不安排单独抹茶课。下方仅为历史资料，未选择福寿园课程。保留宇治茶店与茶道品茶。石磨并非完整鲜叶到茶粉工艺；CHA 公园课程为煎茶。'],
    candidates: [
      { id: 'komurasaki', state: 'removed', option: 'A', origin: 'current', name: ['Komurasaki An', 'Komurasaki An 小紫庵'], url: 'https://tea-komurasaki.com/',
        pros: ['Private, English-guided stone-milling and tea preparation in Arashiyama, as described in the previous guide.', '旧版指南描述为岚山的私享英语指导石磨与泡茶体验。'],
        cons: ['Focuses on grinding and preparation, with limited coverage of the full production chain.', '重点在研磨与冲泡，完整生产链的覆盖有限。'],
        fit: ['Removed from the approved plan. No separate stone-milling class, including Fukujuen, is selected; casual matcha tasting in Uji remains possible.', '已从批准计划中移除。未选择任何单独石磨课，包括福寿园；仍可在宇治随意品尝抹茶。'] },
      { id: 'fukujuen-uji', option: 'B', origin: 'traveler', name: ['Fukujuen Uji Kobo', '福寿园宇治工房'], url: 'https://experience.fukujuen.com/en/modelcourse/ujikoubou-stone-mill/',
        pros: ['Established tea specialist; stone-milling plus museum displays can add context about processing.', '专业茶商提供石磨体验，结合馆内展示，可了解更多加工背景。'],
        cons: ['Introductory milling does not cover full fresh-leaf-to-powder production. Verify English instruction and dates.', '入门研磨并不涵盖完整的鲜叶到茶粉制作。需核实英语指导与日期。'],
        fit: ['A traveler-suggested Uji comparison for milling and tea knowledge; check the workshop separately from museum access.', '旅行者提出的宇治研磨与茶知识备选；需分别核实工作坊及参观安排。'] },
      { id: 'fukujuen-cha', option: 'C', origin: 'researched', name: ['Fukujuen CHA Experience Park', '福寿园 CHA 游学公园'], url: 'https://experience.fukujuen.com/en/modelcourse/cha-machine-made-tea/',
        pros: ['The official mechanical tea-making course covers several sencha-processing stages and offers broader production education.', '官方机械制茶课程涵盖多个煎茶加工阶段，可提供更广泛的生产知识。'],
        cons: ['Located in Kizugawa, with additional transport and a longer session. Steaming is explained, not performed; this is not full matcha production.', '位于木津川市，需要额外交通与较长时间。蒸青仅讲解，不实际操作；并非完整抹茶生产。'],
        fit: ['Investigate only if production education is a priority. Confirm seasonality, English support, transport and April availability before any itinerary discussion.', '仅在重视生产知识时进一步了解；在讨论调整行程前，核实季节、英语支持、交通及4月名额。'] }
    ]
  },
  {
    id: 'sushi', question: 'Q3', title: ['Sushi class', '寿司课'],
    intro: ['Suiren is preferred as Sushi-only D, not reserved. The single itinerary provisionally targets Tuesday April 20, 11:00–13:30. The published curriculum is accepted; exact guest participation is not independently verified. Confirm late-April operation and interpretation. Q3 A–C below are historical codes only.', '首选寿司专项 D（Suiren），尚未预订。单一行程暂定4月20日周二11:00–13:30。已接受公开课程，具体客人操作未独立核实。确认4月下旬开课与口译安排。下方 Q3 A–C 仅为历史代码。'],
    candidates: [
      { id: 'suiren', state: 'preferred', option: 'D', origin: 'researched', checked: '2026-12-05', name: ['Kyoto Japanese Food Studio / Miyagawacho Suiren', 'Kyoto Japanese Food Studio／宫川町水簾'], url: 'https://suiren-group.com/school/index_class_en.html',
        pros: ['Official chef-led curriculum includes rice cooking and sushi vinegar. Preferred for the provisional Tuesday April 20 slot, target 11:00–13:30; not reserved. The published curriculum is accepted.', '官方厨师指导课程包含煮饭与寿司醋。暂定首选4月20日周二课程，目标11:00–13:30；未预订。已接受公开课程。'],
        cons: ['Published Tue/Thu/Sat sessions and April availability must be confirmed. Exact guest-led steps are not independently verified; that uncertainty does not block the accepted class. English interpretation is separately charged per person.', '公开周二／四／六课程与4月名额需确认。客人亲自操作的具体步骤未独立核实，但不作为否决已接受课程的条件。英语口译另按每人收费。'],
        fit: ['Checked Dec 5, 2026: ¥16,500 tuition + ¥7,700 interpretation per person = ¥24,200/person, ¥48,400 for two if both surcharges apply. Indicative only; reconfirm price, interpretation and reservation/cancellation terms. These published references do not validate the now-stale trip budget; no private paid amount is shown.', '2026年12月5日核查：每人学费¥16,500＋口译¥7,700＝¥24,200；若两人均收附加费，两人¥48,400。仅供参考；重新核实价格、口译及预约／取消条款。这些公开参考价不能验证现已失效的旅行预算，不展示私人实付金额。'] },
      { id: 'atelier', state: 'alternative', option: 'A', origin: 'current', name: ['Atelier SUSHI', 'Atelier SUSHI 寿司工坊'], url: 'https://www.atelierthe99sushi.com/',
        pros: ['Small English-led workshops in an intimate Kyoto setting, with attention to ingredients and sourcing.', '京都的小团英语工作坊，环境亲切，注重食材与来源。'],
        cons: ['Fish is typically prepared in advance in the comparison brief; confirm this directly. Extensive knife work is not established.', '比较资料描述鱼片通常提前处理；应直接核实。尚未确认包含深入用刀练习。'],
        fit: ['Not selected. The official FAQ says rice is already cooked and fish pre-sliced; see the sushi-only comparison for the raw-rice criterion.', '未选定。官方常见问题说明米饭已煮好、鱼片已切好；从生米煮饭的要求详见寿司专项比较。'] },
      { id: 'musubu', state: 'alternative', option: 'B', origin: 'researched', name: ['musubu · professional chef lesson', '结 musubu · 专业厨师课程'], url: 'https://www.klook.com/activity/150639-sushi-making-experience-with-a-professional-chef/', listing: true,
        pros: ['The Klook listing describes direct guidance from a professional sushi chef.', 'Klook 活动页面介绍由专业寿司厨师直接指导。'],
        cons: ['Exact operator, hands-on knife work, fish handling, instruction language and April availability still need confirmation.', '具体运营方、亲自用刀、鱼类处理、教学语言及4月名额仍需确认。'],
        fit: ['A research lead for chef interaction, not a confirmed skills upgrade. Obtain the detailed lesson plan first.', '可进一步了解厨师互动，但尚不能确认技能学习更深入；先获取详细教学内容。'] },
      { id: 'moon-back', state: 'alternative', option: 'C', origin: 'researched', name: ['MOON and BACK', 'MOON and BACK 寿司体验'], url: 'https://www.moonandbackkyoto.com/sushi-experience',
        pros: ['Advertises fish slicing, sushi-rice preparation and nigiri skills.', '宣传内容包含鱼片切制、寿司饭制作与握寿司技巧。'],
        cons: ['Around 60 minutes; a short introductory class with limited time for practice.', '约60分钟，属于简短入门课程，练习时间有限。'],
        fit: ['Worth comparing if fish slicing matters; verify who handles knives, English support and April dates.', '若重视切鱼片，可进一步比较；核实由谁用刀、英语支持及4月日期。'] }
    ]
  },
  {
    id: 'wagyu', question: 'Q4', title: ['Wagyu', '和牛'],
    intro: ['Approved Q4 = B: Mouriya Gion is the preferred commemorative dinner on Saturday April 24, not a reservation. A cooking class is a different experience.', '已批准 Q4 = B：首选4月24日周六 Mouriya Gion 纪念晚餐，并非已预订。料理课属于不同类型的体验。'],
    candidates: [
      { id: 'kosa', state: 'former', option: 'A', origin: 'current', name: ['Kōsa', 'Kōsa 京都餐厅'], url: 'https://www.kosakyoto.com/',
        pros: ['Comfortable modern anniversary-dinner setting, with wagyu options on the published menu.', '现代舒适的周年晚餐环境，公开菜单列有和牛选择。'],
        cons: ['Less focused on a specialist chef counter; a dining experience rather than cooking instruction.', '较少聚焦专业厨师吧台体验；属于用餐，并非烹饪教学。'],
        fit: ['Historical dinner alternative. Mouriya Gion is now preferred; no old Kōsa quote is used for the new dinner.', '历史晚餐备选，现首选 Mouriya Gion；新晚餐不沿用 Kōsa 的旧报价。'] },
      { id: 'mouriya', state: 'preferred', option: 'B', origin: 'researched', name: ['Mouriya Gion', 'Mouriya Gion 祇园莫利亚'], url: 'https://www.mouriya.co.jp/en/gion',
        pros: ['Kobe-beef specialist with counter seating and chef-led teppanyaki.', '专门经营神户牛肉，设有吧台座位，可观看厨师铁板烧。'],
        cons: ['Premium cost; guests watch and dine rather than cook hands-on.', '费用较高；客人观看与用餐，并非亲自烹饪。'],
        fit: ['Preferred April 24 commemorative dinner, not reserved. Confirm the exact beef course, April price and availability; this is dining, not a cooking class.', '首选4月24日纪念晚餐，尚未预订。核实具体牛肉套餐、4月价格与名额；属于用餐，并非料理课。'] },
      { id: 'misono', option: 'C', origin: 'researched', name: ['Steak Misono Kyoto', 'Steak Misono 京都御园'], url: 'https://misono.org/en/shop/kyoto/menu/',
        pros: ['Established teppanyaki tradition and an opportunity for chef interaction over a steak dinner.', '具有悠久铁板烧传统，可在牛排晚餐中与厨师互动。'],
        cons: ['A classical steak dinner rather than hands-on instruction.', '属于经典牛排晚餐，并非动手教学。'],
        fit: ['An alternative dining style to investigate; verify the exact course, counter seating and availability.', '可进一步了解的用餐风格备选；核实具体套餐、吧台座位与名额。'] },
      { id: 'green-cuisine', option: 'D', origin: 'researched', different: true, name: ['Kyoto Green Cuisine', 'Kyoto Green Cuisine 京都料理课'], url: 'https://www.kyotogreencuisine.jp/traditional-cooking-class-kyoto/',
        pros: ['Private hands-on cooking; the advertised menus include wagyu sushi.', '私享动手料理课；宣传菜单包含和牛寿司。'],
        cons: ['A different experience: not a premium wagyu steak dinner or a teppanyaki class. Menu details and dietary wording need clarification.', '属于不同体验：并非高级和牛牛排晚餐或铁板烧课。菜单细节与饮食说明需澄清。'],
        fit: ['Historical cooking alternative only. Kyoto Green Cuisine is the same team as Satoru & Akiko (Sushi-only E), not another separate sushi candidate; confirm the exact menu.', '仅为历史料理备选。Kyoto Green Cuisine 与 Satoru、Akiko（寿司专项 E）为同一团队，不另算一个寿司候选；具体菜单需确认。'] }
    ]
  }
];

let language = new URLSearchParams(window.location.search).get('lang') === 'zh' ? 'zh' : 'en';
const element = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};

function render() {
  const t = copy[language];
  const n = language === 'zh' ? 1 : 0;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.title = t.title + ' · Japan 2027';
  document.querySelectorAll('a[href^="index.html"]').forEach(link => { link.setAttribute('href', 'index.html?lang=' + language); });
  document.querySelectorAll('[data-copy]').forEach(node => { node.textContent = t[node.dataset.copy]; });
  document.getElementById('language-control').setAttribute('aria-label', t.languageLabel);
  for (const code of ['en', 'zh']) document.getElementById('lang-' + code).setAttribute('aria-pressed', String(language === code));
  const nav = document.getElementById('category-nav');
  nav.setAttribute('aria-label', t.navLabel);
  nav.replaceChildren();
  const container = document.getElementById('comparisons');
  container.replaceChildren();
  for (const category of categories) {
    const jump = element('a', category.question + ' · ' + category.title[n]);
    jump.href = '#' + category.id;
    nav.append(jump);
    const section = element('section', undefined, 'category');
    section.id = category.id;
    section.setAttribute('aria-labelledby', category.id + '-title');
    const heading = element('h2', category.question + ' · ' + category.title[n]);
    heading.id = category.id + '-title';
    section.append(heading, element('p', category.intro[n], 'category-intro'));
    if (category.id === 'sushi') {
      const sushiLink = element('a', t.sushiLink, 'resource');
      sushiLink.href = 'sushi-classes.html?lang=' + language;
      section.append(sushiLink);
    }
    const cards = element('div', undefined, 'cards');
    for (const candidate of category.candidates) {
      const card = element('article', undefined, 'card ' + candidate.origin + ' ' + (candidate.state || 'alternative'));
      card.dataset.candidate = candidate.id;
      card.dataset.option = candidate.option;
      card.append(element('p', (candidate.id === 'suiren' ? (language === 'en' ? 'Sushi-only = D' : '寿司专项 = D') : (category.id === 'sushi' ? t.historical + ' ' : '') + category.question + ' = ' + candidate.option), 'option-code'));
      const chips = element('div', undefined, 'chips');
      chips.append(element('span', t[candidate.origin], 'chip ' + candidate.origin));
      if (candidate.different) chips.append(element('span', t.different, 'chip type'));
      card.append(chips, element('p', t[candidate.state || 'alternative'], 'status'), element('h3', candidate.option + ' · ' + candidate.name[n]));
      const details = element('dl');
      for (const key of ['pros', 'cons', 'fit']) details.append(element('dt', t[key]), element('dd', candidate[key][n]));
      const source = element('div', undefined, 'source');
      const link = element('a', candidate.listing ? t.listing : t.provider, 'resource');
      link.href = candidate.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', candidate.name[n] + ': ' + link.textContent);
      source.append(link, element('p', candidate.checked ? (language === 'en' ? 'Source checked: ' : '资料核查：') + candidate.checked : t.sourceDate, 'checked'));
      card.append(details, source);
      cards.append(card);
    }
    section.append(cards);
    container.append(section);
  }
  const answerJump = element('a', t.answerNav);
  answerJump.href = '#answers';
  nav.append(answerJump);
  document.getElementById('answer-template').textContent = language === 'en' ? 'Q1 = B · Tōka-an (preferred, not reserved)\nQ2 = No separate workshop\nQ4 = B · Mouriya Gion (preferred, not reserved)\nSushi-only = D · Suiren (preferred, not reserved)\nDiscussion / alternative = ___' : 'Q1 = B · 桃花庵（首选，未预订）\nQ2 = 不安排单独工作坊\nQ4 = B · Mouriya Gion（首选，未预订）\n寿司专项 = D · Suiren（首选，未预订）\n讨论／其他建议 = ___';
}

for (const code of ['en', 'zh']) {
  document.getElementById('lang-' + code).addEventListener('click', () => { language = code; render(); });
}
render();
