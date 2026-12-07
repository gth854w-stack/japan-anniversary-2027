# Hakone ryokan comparison: specification and evidence

Research reviewed December 6, 2026 (America/Los_Angeles). Scope is the standalone trip repository, not a redesign of Our Travel Planner V5. Mikawaya is an original candidate, not selected or reserved. All alternatives remain unselected/unreserved. Option A dates April 14–16, 2027; Option B retains April 13–15 and requires independent quotes.

## Requirements and acceptance criteria

- [x] New English US / Simplified Chinese page linked from itinerary; language query and return navigation preserved.
- [x] Four properties, exact advertised outdoor room categories, two-person tub evidence distinguished from room occupancy.
- [x] Compare Japanese cuisine, dining location, consecutive-night uncertainty, transit, service style and tradeoffs.
- [x] Separate published indicators, expired promotions, unknown prices and hypothetical arithmetic from April quotes.
- [x] No selection, booking, budget total, itinerary or tea/wagyu/sushi preference changes.
- [x] Accessible mobile cards, semantic scrollable table, keyboard navigation and copyable local-only discussion template.
- [x] Automated bilingual/mobile, clipboard, navigation and approved itinerary/budget preservation checks.
- [ ] User reviews PR. No merge or publication without express approval.
- [ ] Before selection, obtain same-room two-night inventory, tub dimensions/privacy, different second-night menus, Japanese breakfast, itemized price and cancellation terms.

## Evidence ledger

Primary sources only; each card links to its sources. Verified means the supplier advertises the feature, not independent inspection. No date-specific availability search established April inventory. No quotes, reservations, credentials or personal booking information are stored.

| Property | Primary evidence and limits |
|---|---|
| Mikawaya | [Rooms](https://www.hakonekowakien-mikawaya.jp/en/room.html): main, annex and villa outdoor categories; Annex Japanese-Western Suite is indoor. [Cuisine](https://www.hakonekowakien-mikawaya.jp/en/cuisine.html): nabe dinner, Japanese breakfast, restaurant; café pizza is a separate lunch offer. Formal kaiseki and two-night changes not established. [Access](https://www.hakonekowakien-mikawaya.jp/en/access.html) supplies bus/shuttle options. |
| Yama No Chaya | [Official linked booking plan](https://reserve.489ban.net/client/yamanochaya/4/detail/208692) explicitly describes Ajisai's hot-spring outdoor bath as large enough for two, meals in-room, breakfast/dinner included. On retrieval, Ajisai displayed ¥67,715/person/night at two guests, consumption tax included; undated estimate, not April quote. Search previews had older differing prices, so the retrieved page figure is used. Generic sold-out text does not establish April sold-out status. [Official English room site](https://luxury-ryokan.com/room/), [cuisine](https://luxury-ryokan.com/cuisine/), [FAQ](https://luxury-ryokan.com/faq/), [access](https://luxury-ryokan.com/access/) support bath types, Japanese food policy and stairs. The Japanese site yamanochaya.com links this English site. |
| Matsuzakaya | [Ashikariso](https://kinnotake-resorts.com/matsuzakayahonten/en/room/ashikariso) identifies Ashibue, Himeshara, Yamahoshi outdoor baths; Matsukaze shower-only. Room allocation must be confirmed. [Hanare](https://kinnotake-resorts.com/matsuzakayahonten/en/room/hanare/) identifies Senshintei/Gyokoso. [Cuisine](https://kinnotake-resorts.com/matsuzakayahonten/cuisine/) supports seasonal shukuba kaiseki and dinner-drink charges from Oct 1, 2026; [FAQ](https://kinnotake-resorts.com/matsuzakayahonten/faq/) confirms no in-room dining. [Official undated plan listing](https://kinnotake-resorts.com/matsuzakayahonten/room_d_search/?roomTypeCode=3) standard half-board for Ashibue and outdoor maisonette lists ¥107,800 for two per night, tax included, advance card payment. Do not borrow room-page placeholder rates or other properties' calendar prices. Earlier ¥170,500 villa indication was not re-established, so omitted from costing. [Access](https://kinnotake-resorts.com/matsuzakayahonten/en/access/) supports Ashinoyu location and optional arranged transfer. |
| Gōra Kadan Hakone | [Aoi](https://www.gorakadan.com/hakone/rooms/aoi/?lang=en), [Fuji/Ume](https://www.gorakadan.com/hakone/rooms/with-open-air-bath-fuji-ume/?lang=en) establish outdoor suites and seasonal kaiseki; [current FAQ](https://www.gorakadan.com/hakone/faq/?lang=en) establishes dining, breakfast choice, station shuttle and accessibility limits. No numeric qualifying-room rate verified. No claim of nightly menu variation found in current FAQ/room sources; prior conversation's stronger claim is not repeated. Do not confuse Hakone with Gora Kadan Fuji, or day-use prices with overnight suites. |

Mikawaya's [operator promotion](https://www.fujita-kanko.co.jp/sub/wp-content/uploads/2026/02/2026_0224_mikawaya-2.pdf), already recorded in the approved budget ledger, expired March 19, 2026. Rechecked the release: its dinner is explicitly Japanese-Western kaiseki with lobster Thermidor and breakfast Japanese or Western. This substantiates Western influence in the expired promotional plan, without proving the current adult dinner is identical. Retained as historical context, not a current offer or qualifying-room price.

For all four, second-night dinner differences remain unverified. Seasonal/monthly changes are insufficient proof. For Yama only, Ajisai's explicit two-person bath statement supports simultaneous capacity; for the others, two-person room capacity is deliberately not promoted to tub capacity. Other outdoor categories do not automatically inherit Ajisai's bath dimensions.

## Budget model

The approved [BUDGET.md](BUDGET.md) and all numeric inputs remain unchanged. Central subtotal ¥690,000 includes ryokan ¥160,000; central total ¥759,000 includes 10% contingency. Let Q be comparable two-night half-board room quote for two including consumption tax/service, excluding separately retained bathing tax; E is net change to extras/tax/transport after removing duplicates. Hypothetical central total = (690000 − 160000 + Q + E) + round((690000 − 160000 + Q + E) × .10).

Undated repeated-night illustrations only: Ajisai Q = 135430 × 2 = 270860 → 880946; Matsuzakaya Q = 107800 × 2 = 215600 → 820160. No assumed same rate on both April nights, no inventory promise, no revised forecast. Do not extrapolate Matsuzakaya's price to detached villas. Gōra Kadan impact remains unknown. Reconcile existing Hakone bathing-tax reserve ¥600, included meals, dinner drinks and optional transfer costs before any later approved budget update.

## Phased roadmap and status

1. Research and comparison implementation: prepared for review, no decision implied.
2. Validation: run `node tests/ryokan.cjs` and existing `node tests/experiences.cjs`; external requests blocked, so these tests do not validate live supplier inventory or map loading. Screenshots via `SCREENSHOT_DIR`.
3. User review: PR only; do not merge or publish without approval.
4. Quote stage: confirm exact category, privacy and two-person tub, two-night menu variation and itemized comparable costs. Update trip budget only on separate approval.

No new backend, storage, analytics or answer collection. Clipboard access occurs only after the Copy button is pressed; manual selection is the fallback. Research is kept in data separately from rendering for maintainability. Existing shared comparison styles are reused without edits.

## Validation results — December 6, 2026

- New suite: 8 configurations (320/390/768/1440 px × English/Simplified Chinese), no page overflow or JavaScript errors; table/card semantics, status, source-link safety, keyboard skip navigation, locale round trips, query/hash retention, clipboard success and manual fallback passed.
- Full data equality against approved `87abade` protects all A/B itinerary strings, numeric budget inputs/totals, FX, selected experiences, photos, maps and sources. Existing comparison files and budget documentation are unchanged.
- Existing suite: 16 comparison configurations, 48 itinerary configurations and 20 navigation round trips passed.
- Visually inspected English mobile and Chinese desktop full-page captures; all eight captures generated locally.
- Tests block external requests; no live April inventory, provider availability or map/photo-loading guarantee.
