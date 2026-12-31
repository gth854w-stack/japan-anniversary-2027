# Options navigation and Kyoto lodging shortlist

Updated 2026-12-31. Applies to standalone public Japan Anniversary Trip 2027 site, not the private Our Travel Planner platform.

## Acceptance criteria

- [x] Main itinerary Experiences section gains a Kyoto accommodation information card pointing to `kyoto-hotels.html`.
- [x] Sushi and Hakone ryokan comparison links move from separate section-top paragraphs into the respective cards. Tōka-an tea and Mouriya Gion each also link from their cards to dedicated history pages.
- [x] The old `experiences.html` becomes a clean five-category options index. Current historical research splits into `tea-ceremony.html` and `wagyu-dinner.html`; `sushi-classes.html` and `ryokan-comparison.html` stay separate.
- [x] The **canceled separate matcha workshop** category and duplicate original sushi category are removed from visible old comparison and its unused script; version control retains their history.
- [x] New options pages support EN-US / 简体中文 and preserve language in return navigation; mobile card layout and keyboard skip link use existing styles.
- [x] Kyoto candidates are real hotels supported by official supplier pages, with distinct location/value propositions.
- [x] April 19–25 is the selected hotel segment; flight times are still provisional. No current hotel availability, private booking proof, room details, or rates are published. Actual USD charges and local taxes are tracked privately.
- [x] No private reservation data, receipt, contact information or paid rate is included.
- [ ] Independent browser test run and screenshot review on the PR branch.
- [ ] User approves PR before merge or GitHub Pages deployment.

## Kyoto shortlist and evidence

The Gate Hotel Kyoto Takasegawa is now the **selected Kyoto lodging base** for two adults, April 19–25, 2027, followed by selected Gōra Kadan April 25–27. This is public hotel-selection information only, NOT booking-status confirmation. The other three hotels remain **historical unselected alternatives**. The trip's arrival / departure flights are unconfirmed. Four hotels were selected for *different* tradeoffs, rather than implying a verified price ranking or best hotel:

| Candidate | Focus | Official source | Limits |
|---|---|---|---|
| Hotel The Celestine Kyoto Gion | Quiet southern Higashiyama/Gion base and Japanese-influenced hospitality | [hotel](https://www.celestinehotels.jp/en/kyoto-gion/), [access](https://www.celestinehotels.jp/en/kyoto-gion/access/) | Shuttle timetable and six-night room rates not confirmed. |
| The Gate Hotel Kyoto Takasegawa by Hulic | Central Kawaramachi / Kiyamachi convenience, walking distance to train and restaurants | [hotel](https://www.gate-hotel.jp/en/kyoto/), [access](https://www.gate-hotel.jp/en/kyoto/access.html) | Confirm quieter room, laundry and six-night total. |
| Nohga Hotel Kiyomizu Kyoto | Contemporary, Kyoto-craft-led design and Kiyomizu-Gojo setting | [hotel](https://www.nohgahotel.com/kiyomizu/en/), [rooms](https://www.nohgahotel.com/kiyomizu/en/rooms/) | Its contemporary restaurant is not a traditional kaiseki offering; chosen Hakone hotel covers that dining goal. |
| SOWAKA | Historic Gion hospitality and distinctly Japanese interiors | [hotel](https://sowaka.com/eng/), [location](https://sowaka.com/eng/access/) | Room designs vary; potential premium pricing not yet independently quoted. |

Hotel websites and access descriptions reviewed December 27, 2026, but they do **not** confirm these exact dates, inventory, USD settlement value, taxes or cancellation. Official Kyoto accommodation tax should be reconciled in a dated quote. Do not derive a fake USD estimate from a different April week; request directly comparable room-only totals for **two adults / six nights**, any desired Japanese breakfasts, taxes, fees, cancellation and bedding.

Recommended initial comparisons: Gate for day-to-day transit and dining, Celestine for calmer Gion atmosphere, Nohga for potentially economical modern comfort, SOWAKA for cultural atmosphere. These are editorial tradeoffs, not price or room-quality measurements.

## Product organization

- `index.html` is the evolving visit guide. Cards link directly to an individual decision page and inherit `?lang=zh` when active.
- `experiences.html` remains a short navigation hub for visitors arriving from old links/bookmarks.
- `tea-ceremony.html` + `wagyu-dinner.html` use shared `experience-detail.js` with **only retained relevant categories** and previous option provenance.
- `sushi-classes.html` remains the authoritative sushi A–F research history; no redundant original sushi candidates in the hub.
- `ryokan-comparison.html` remains the Gōra Kadan comparison/history page. Never confuse selected hotel with publication of booking or invoice details.
- `kyoto-hotels.html` + `kyoto-hotels.js` are comparison-only. No private upload, persisted preference, booking backend or public confirmation feature.

## Review and test plan

1. `node tests/experiences.cjs` and `node tests/ryokan.cjs`, following README setup. For each EN/zh page across 320/390/768/1440 pixels, check zero overflow, no JS exception and no personal-data leakage.
2. From every relevant home itinerary card, open the correct detail page; toggle language, follow Back and confirm retained locale. Verify hub's five links.
3. Visually inspect a mobile and desktop screenshot. Browser tests block external requests and do not establish actual hotel inventory, photo availability or third-party page health.
4. Discuss and book Kyoto accommodation outside the public repository. Only user-approved, sanitized status/date updates may be published later.

## Project status

A PR is proposed for review only. **Do not merge or publish until explicitly approved**. No Kyoto hotel has been selected and no existing booking has been changed.

## Kyoto lodging choice update — December 31, 2026

The Gate Hotel Kyoto Takasegawa by Hulic is the selected public Kyoto base for the six-night April 19–25 segment. Its exact private reservation confirmation, room, payment details, credentials, and cancellation terms must never enter this public repository. Preserve this hotel only as a *selected planning base* on the website; do not mark its private confirmation status or imply other bookings are confirmed. Flights and preferred Kyoto experiences remain open. The private Apple Numbers-compatible tracker is maintained separately.
