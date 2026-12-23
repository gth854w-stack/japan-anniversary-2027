'use strict';

const copy = {
  en: {
    skip: 'Skip to comparison', back: '← Back to the itinerary', kicker: 'SUSHI ONLY · D PREFERRED, NOT RESERVED',
    title: 'Sushi classes · D preferred',
    intro: 'Kyoto Japanese Food Studio / Miyagawacho Suiren is preferred as Sushi-only D, not reserved. All six candidates remain for review. A–F are experience answer codes; historical Q3 entries remain for reference.',
    evidenceNote: 'Published descriptions are evidence of what is advertised, not independent verification of what guests actually do. The user accepts Suiren’s published curriculum. Exact personal rice steps remain unverified, not a selection blocker; confirm late-April operation and interpretation.',
    schedule: 'One eight-night itinerary: Kyoto April 19–25 is provisional. Suiren targets Tuesday April 20, 11:00–13:30 if offered. Uji/Tōka-an is planned April 22 and the Mouriya commemorative dinner April 24; the Kyoto-to-Hakone transfer is April 25. Kyoto lodging, flights and all three Kyoto sessions remain unconfirmed.',
    criteriaTitle: 'Rice curriculum · accepted, with evidence limits',
    criteriaIntro: 'Seasoning pre-cooked rice is not the same as cooking rice. The following steps describe the comparison questions, not conditions that reopen the accepted Suiren choice:',
    steps: ['Wash raw rice', 'Soak the grains', 'Cook the rice', 'Season with sushi vinegar', 'Cool and handle the rice'],
    priceNote: 'Suiren’s published schedule, curriculum and fees were rechecked December 5, 2026; other source listings date to December 1. All prices are indicative, not April 2027 quotes. JPY figures do not revise the itinerary budget.',
    candidateTitle: 'Six candidates · D preferred, not reserved', rice: 'Rice-cooking evidence', participation: 'Guest participation / gaps',
    instructor: 'Instruction experience', location: 'Location', practical: 'Duration / price', pros: 'Pros', cons: 'Cons / uncertainty',
    ask: 'Ask before booking', preferred: 'Preferred · not reserved · April 2027 unconfirmed', pending: 'Alternative · unselected',
    answerTitle: 'Discuss the preferred choice',
    answerIntro: 'D is preferred, not reserved. You can still discuss it or suggest an alternative A–F or ?. Copy the discussion template into your own message; the page does not submit or save answers.',
    template: 'Preferred sushi class = D · Suiren (not reserved)\nDiscussion / alternative (A–F or ?) = ___\nPublished curriculum accepted; interpretation / logistics questions = ___',
    checked: 'Suiren rechecked December 5, 2026; other sources December 1. No April 2027 booking, class availability or each guest’s personal rice-cooking participation is confirmed.',
    broad: 'See the approved experience decisions ↗', languageLabel: 'Comparison language', navLabel: 'Sushi candidates',
    official: 'Official provider ↗', faq: 'Official FAQ ↗', partner: 'Partner listing ↗', host: 'Host listing ↗', about: 'Official operator profile ↗',
    date: 'Sources checked: 2026-12-01', answerNav: 'Reply template'
  },
  zh: {
    skip: '跳至课程比较', back: '← 返回原行程', kicker: '寿司专项 · 首选 D，尚未预订',
    title: '寿司课比较 · 首选 D',
    intro: '首选寿司专项 D：Kyoto Japanese Food Studio／宫川町水簾（Suiren），尚未预订。六候选均保留供审阅。A–F 为体验代码，历史 Q3 条目保留作参考。',
    evidenceNote: '公开介绍只能证明宣传内容，不能独立证实客人实际操作的步骤。已接受 Suiren 公开课程，具体个人煮饭步骤未独立核实，但不作为选择障碍；确认4月下旬营业与口译安排。',
    schedule: '单一八晚行程：京都4月19—25日为暂定。若开课，Suiren 目标为4月20日周二11:00–13:30。宇治／桃花庵暂定4月22日，Mouriya 纪念晚餐为4月24日，4月25日从京都前往箱根。京都住宿、航班及三项京都体验场次均未确认。',
    criteriaTitle: '煮饭课程 · 已接受，注明证据范围',
    criteriaIntro: '给已煮熟的米饭调味，不等于亲自煮饭。下列步骤用于说明比较问题，并非重新否决已接受 Suiren 选择的条件：',
    steps: ['淘洗生米', '浸泡米粒', '煮饭', '用寿司醋调味', '冷却并处理米饭'],
    priceNote: 'Suiren 的公开课表、课程与费用重新核查于2026年12月5日；其他资料核查于12月1日。所有价格仅供参考，并非2027年4月报价。日元金额不会改动原行程预算。',
    candidateTitle: '六个候选 · 首选 D，尚未预订', rice: '煮饭证据', participation: '客人操作／证据缺口',
    instructor: '教学经验', location: '地点', practical: '时长／价格', pros: '优点', cons: '缺点／不确定事项',
    ask: '预订前须询问', preferred: '首选 · 尚未预订 · 2027年4月未确认', pending: '备选 · 未选定',
    answerTitle: '讨论首选课程',
    answerIntro: '首选 D，尚未预订。仍可讨论或提出 A–F 其他建议或 ?。可将讨论模板复制到自己的消息中；本页不会提交或保存答案。',
    template: '首选寿司课 = D · Suiren（尚未预订）\n讨论／其他建议（A–F 或 ?）= ___\n已接受公开课程；口译／接驳问题 = ___',
    checked: 'Suiren 重新核查于2026年12月5日，其他资料为12月1日。2027年4月预订、课程名额及每位客人亲自煮饭的内容均未确认。',
    broad: '查看已批准的体验决定 ↗', languageLabel: '比较页面语言', navLabel: '寿司课候选',
    official: '官方主办方 ↗', faq: '官方常见问题 ↗', partner: '合作平台页面 ↗', host: '主办者活动页面 ↗', about: '官方主办者介绍 ↗',
    date: '资料核查：2026-12-01', answerNav: '回复模板'
  }
};

// Stable codes are independent of itinerary A/B and historical broad-page Q3.
const sushiCandidates = [
  { code: 'A', id: 'atelier', name: ['Atelier SUSHI', 'Atelier SUSHI 寿司工坊'],
    rice: ['Official FAQ: rice is already cooked and fish pre-sliced. Raw-grain cooking is not part of the advertised preparation.', '官方常见问题：米饭已煮好、鱼片已切好。宣传中的备料不包含从生米煮饭。'],
    participation: ['Shaping and rolling are taught; do not assume washing, soaking or cooking. Ask whether a different session can meet the requirement.', '教授握制与卷制；不可假定有淘米、浸泡或煮饭。可询问其他场次能否满足要求。'],
    instructor: ['Officially described as English-guided Japanese-instructor workshops; professional sushi-chef credentials are not established here.', '官方介绍为日本教师英语指导工作坊；本页未核实专业寿司厨师资历。'],
    location: ['Kyoto, near Kiyomizu-dera according to the FAQ; confirm meeting point.', '官方常见问题介绍位于京都清水寺附近；集合点待确认。'],
    practical: ['About 90 minutes per official FAQ. Request the current class price.', '官方常见问题列约90分钟；请索取现行课程价格。'],
    pros: ['English small-group setting; nigiri and maki practice.', '英语小团环境，可练习握寿司与寿司卷。'],
    cons: ['The published format does not meet the raw-rice preparation goal.', '公开形式不符合从生米备饭的目标。'],
    ask: ['Would guests personally cook raw rice in the exact session offered?', '所提供的具体场次，客人能否亲自用生米煮饭？'],
    sources: [['official', 'https://www.atelierthe99sushi.com/'], ['faq', 'https://www.atelierthe99sushi.com/faqs']] },
  { code: 'B', id: 'musubu', name: ['musubu · professional chef lesson', '结 musubu · 专业厨师课程'],
    rice: ['Rice-from-raw is unconfirmed in the Klook description. Silence does not establish that rice cooking is absent.', 'Klook 介绍中，从生米煮饭尚未确认。未提及不等于没有煮饭。'],
    participation: ['The listing focuses on nigiri instruction; washing, soaking, cooking and cooling responsibilities need clarification.', '页面重点为握寿司指导；淘米、浸泡、煮饭与冷却由谁操作，需澄清。'],
    instructor: ['Klook advertises guidance by a professional sushi chef; verify the exact operator and instructor.', 'Klook 宣传由专业寿司厨师指导；核实具体运营方与教师。'],
    location: ['Central Kyoto, Bukkoji/Fuyacho area per listing; confirm venue.', '页面列京都市中心佛光寺／麸屋町一带；场地待确认。'],
    practical: ['Listing: about 90 minutes, English/Japanese. Request a current quote and April schedule.', '页面列约90分钟，英语／日语；索取现行报价与4月课表。'],
    pros: ['Professional-chef guidance is advertised.', '宣传提供专业厨师指导。'],
    cons: ['The rice curriculum, fish handling and exact language arrangement are not established.', '煮饭课程、鱼类处理及具体语言安排尚未核实。'],
    ask: ['Can the operator confirm guest-led raw-rice cooking and all five steps in writing?', '主办方能否书面确认由客人亲自从生米煮饭并完成五步？'],
    sources: [['partner', 'https://www.klook.com/activity/150639-sushi-making-experience-with-a-professional-chef/']] },
  { code: 'C', id: 'moon-back', name: ['MOON and BACK', 'MOON and BACK 寿司体验'],
    rice: ['Official wording starts with freshly cooked rice to make shari. This does not say guests cook uncooked grains.', '官方描述从刚煮好的米饭制作寿司饭，并未说明客人从生米煮起。'],
    participation: ['Fish slicing, rice seasoning and nigiri are advertised. Washing, soaking and cooking grains are unconfirmed.', '宣传有切鱼片、米饭调味与握寿司；淘米、浸泡及从生米煮饭未确认。'],
    instructor: ['Provider-led introductory sushi skills; verify the instructor and English support.', '主办方提供寿司技能入门；核实教师与英语支持。'],
    location: ['Central Kyoto; confirm which store hosts the session.', '京都市中心；核实具体上课门店。'],
    practical: ['Official description: about 60 minutes. Ask for the current price.', '官方介绍约60分钟；询问现行价格。'],
    pros: ['Fish slicing and sushi-rice skills are specifically advertised.', '明确宣传鱼片切制与寿司饭技巧。'],
    cons: ['Short format; freshly cooked rice is not proof of raw-rice cooking by guests.', '课程简短；刚煮好的米饭不等于客人亲自从生米煮饭。'],
    ask: ['Does this session actually include cooking uncooked rice, or only seasoning cooked rice?', '本场次实际包含从生米煮饭，还是仅给熟饭调味？'],
    sources: [['official', 'https://www.moonandbackkyoto.com/sushi-experience']] },
  { code: 'D', id: 'suiren', preferred: true, checked: '2026-12-05', name: ['Kyoto Japanese Food Studio · Miyagawacho Suiren', '京都日本料理工作室 · 宫川町水簾'],
    rice: ['Official curriculum includes making rice and sushi vinegar, giving stronger production evidence than assembly-only classes.', '官方课程包含制作米饭与寿司醋，比只组装寿司的课程有更明确的制作证据。'],
    participation: ['The published curriculum is accepted. The precise guest-led washing/soaking/cooking, seasoning and cooling steps are not independently verified, but this is not a blocker.', '已接受公开课程。学员亲自淘米、浸泡、从生米煮饭、调味与冷却的具体步骤未独立核实，但不作为选择障碍。'],
    instructor: ['Official biography identifies executive chef Munehiro Shimatani; teaching is chef-led.', '官方简介列行政总厨 Munehiro Shimatani，由厨师授课。'],
    location: ['Kyoto Station area; public cooking studio.', '京都站一带的公开料理工作室。'],
    practical: ['Rechecked Dec 5, 2026: published Tue/Thu/Sat 11:00–13:30; ¥16,500 tuition + ¥7,700 English interpretation per person = ¥24,200/person, ¥48,400 for two if both surcharges apply. Indicative, not confirmed 2027 pricing; verify interpretation, fees and availability.', '2026年12月5日重新核查：公开周二／四／六11:00–13:30；每人学费¥16,500＋英语口译¥7,700＝¥24,200，若两人均收附加费，两人¥48,400。仅为参考，并非2027年确认价格；核实口译、费用与名额。'],
    pros: ['Broader Japanese-cooking curriculum alongside sushi.', '除寿司外，还涵盖更广泛的日本料理内容。'],
    cons: ['Interpreter surcharge and limited published weekdays; the April 20 session still needs confirmation. Detailed guest participation remains unverified, not a veto on the accepted curriculum.', '有口译附加费与公开上课日限制；4月20日场次仍需确认。具体客人操作未独立核实，不作为否决已接受课程的条件。'],
    ask: ['Confirm the April 20 session, English interpreter, current fees and booking terms; the published curriculum has already been accepted. The page lists applying at least 7 days ahead and 100% cancellation from 7 days before; reconfirm current terms before reserving.', '核实4月20日场次、英语口译、现行费用与预约条款；已接受公开课程。页面列至少提前7天申请，开课前7天起收100%取消费；预订前须重新确认现行条款。'],
    sources: [['official', 'https://suiren-group.com/school/index_class_en.html']] },
  { code: 'E', id: 'satoru-akiko', name: ['Satoru & Akiko · Arashiyama home class', 'Satoru 与 Akiko · 岚山家庭料理课'],
    rice: ['The host listing explicitly describes cooking sushi rice in a pot, then seasoning it. This is the clearest explicit pot-cooking claim among these descriptions, not an independently verified lesson.', '主办者页面明确描述锅中煮寿司饭后调味，是这些介绍中最明确的锅煮饭表述，但并非独立验证过的教学。'],
    participation: ['Confirm who washes, soaks and cooks the grains, and whether guests also cool the rice themselves.', '核实由谁淘米、浸泡与煮饭，以及客人是否也亲自冷却米饭。'],
    instructor: ['Host profiles describe long professional-kitchen experience and English support; verify the actual teaching arrangement.', '主办者简介介绍长期专业厨房经验及英语支持；核实实际教学安排。'],
    location: ['Arashiyama home class; meeting near Hankyu Arashiyama Station. No private home address is published here.', '岚山家庭课，在阪急岚山站附近集合。本页不发布私人住宅地址。'],
    practical: ['Host listing: about 2 hours. Request the current menu, quote and April 2027 operating schedule.', '主办者页面列约2小时；索取现行菜单、报价与2027年4月运营课表。'],
    pros: ['Nigiri, maki and temaki with an explicit pot-rice step in the listing.', '有握寿司、寿司卷与手卷，页面明确列出锅煮饭步骤。'],
    cons: ['Current listing/menu details need reconfirmation. The official profile identifies Satoru & Akiko as Kyoto Green Cuisine: one operator, not another separate sushi candidate.', '现行页面／菜单细节需再确认。官方简介将 Satoru 与 Akiko 列为 Kyoto Green Cuisine：同一主办方，不能再算另一个寿司候选。'],
    ask: ['Is this exact nigiri/maki/temaki class running in April, with each guest cooking raw rice?', '4月是否运营这一个握寿司／寿司卷／手卷课程，且每位客人都亲自从生米煮饭？'],
    sources: [['host', 'https://airkitchen.me/kitchen/11753.php'], ['about', 'https://www.kyotogreencuisine.jp/about-us/']] },
  { code: 'F', id: 'roujiya', name: ['Roujiya · Kaori', 'Roujiya ろうじ屋 · Kaori'],
    rice: ['Klook explicitly describes washing and cooking rice; the official Sushi and Dashi program does not state those steps as clearly.', 'Klook 明确描述淘米与煮饭；官方寿司与高汤课程并未同样明确列出这些步骤。'],
    participation: ['Promising partner claim; confirm washing, soaking, cooking, seasoning and cooling with Kaori for the exact class.', '合作平台描述值得进一步询问；须向 Kaori 核实具体课程的淘米、浸泡、煮饭、调味与冷却。'],
    instructor: ['Official profile describes Kaori as an English-speaking instructor with over ten years of class experience.', '官方简介介绍 Kaori 以英语授课，有十年以上开课经验。'],
    location: ['Nijo area, Kyoto, in a traditional home setting.', '京都二条一带的传统住宅环境。'],
    practical: ['Official listing: about 2 hours, ¥9,500/person. Klook describes a 2.5-hour package; verify which curriculum, duration and fee applies.', '官方列约2小时、每人¥9,500；Klook 介绍2.5小时套餐。须核实具体课程、时长与费用。'],
    pros: ['Sushi plus dashi and a promising rice-preparation description.', '兼有寿司与高汤，以及值得核实的备饭描述。'],
    cons: ['Partner and official descriptions differ; published rice steps do not guarantee personal participation. The earlier airKitchen listing returned 404 at this check; use the official and Klook sources.', '合作平台与官方介绍不同；列出煮饭步骤不保证客人亲自操作。先前 airKitchen 页面本次核查返回404；请参考官方与 Klook 资料。'],
    ask: ['Does the booked program include guest-led cooking from raw grains, and how does it differ across listings?', '具体预约项目是否由客人从生米开始煮饭？不同平台的项目有何差别？'],
    sources: [['official', 'https://kyotobase.com/cooking-class/'], ['partner', 'https://www.klook.com/activity/103266-2-half-hr-join-kyoto-class-kyoto-style-sushi-making/']] }
];

let language = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function render() {
  const t = copy[language], n = language === 'zh' ? 1 : 0;
  document.documentElement.lang = n ? 'zh-CN' : 'en';
  document.title = t.title + ' · Japan 2027';
  document.querySelectorAll('a[href^="index.html"]').forEach(link => { link.setAttribute('href', 'index.html?lang=' + language); });
  document.querySelectorAll('[data-copy]').forEach(node => { node.textContent = t[node.dataset.copy]; });
  document.getElementById('language-control').setAttribute('aria-label', t.languageLabel);
  for (const code of ['en', 'zh']) document.getElementById('lang-' + code).setAttribute('aria-pressed', String(language === code));
  document.getElementById('rice-criteria').replaceChildren(...t.steps.map(step => element('li', step)));
  const nav = document.getElementById('candidate-nav'), cards = document.getElementById('sushi-cards');
  nav.setAttribute('aria-label', t.navLabel);
  nav.replaceChildren(); cards.replaceChildren();
  for (const candidate of sushiCandidates) {
    const jump = element('a', candidate.code);
    jump.href = '#' + candidate.id;
    jump.setAttribute('aria-label', candidate.code + ' · ' + candidate.name[n]);
    nav.append(jump);
    const card = element('article', undefined, 'card' + (candidate.preferred ? ' preferred' : ''));
    card.id = candidate.id; card.dataset.option = candidate.code;
    card.setAttribute('aria-labelledby', candidate.id + '-title');
    const heading = element('h3', candidate.code + ' · ' + candidate.name[n]);
    heading.id = candidate.id + '-title';
    card.append(element('p', 'Sushi-only ' + candidate.code + ' / 寿司专项 ' + candidate.code, 'option-code'), element('p', candidate.preferred ? t.preferred : t.pending, 'status'), heading);
    const details = element('dl');
    for (const key of ['rice', 'participation', 'instructor', 'location', 'practical', 'pros', 'cons', 'ask']) details.append(element('dt', t[key]), element('dd', candidate[key][n]));
    const sources = element('div', undefined, 'source');
    for (const [type, url] of candidate.sources) {
      const line = element('div'), link = element('a', t[type], 'resource');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', candidate.name[n] + ': ' + t[type]);
      line.append(link); sources.append(line);
    }
    sources.append(element('p', candidate.checked ? (n ? '资料核查：' : 'Source checked: ') + candidate.checked : t.date, 'checked'));
    card.append(details, sources); cards.append(card);
  }
  const reply = element('a', t.answerNav); reply.href = '#answers'; nav.append(reply);
  document.getElementById('answer-template').textContent = t.template;
  document.getElementById('broad-link').href = 'experiences.html?lang=' + language;
}
for (const code of ['en', 'zh']) document.getElementById('lang-' + code).addEventListener('click', () => { language = code; render(); });
render();
