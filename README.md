# japan-anniversary-2027

Standalone static travel report with no build step:

- `index.html`: bilingual itinerary with both trip options and USD/JPY/CNY controls.
  Tōka-an in Uji and Mouriya Gion are preferred, not reserved. The separate matcha
  workshop is removed; Kyoto Japanese Food Studio / Miyagawacho Suiren
  (Sushi-only D) is preferred, not booked.
- `experiences.html`: the earlier four-category comparison, with approved decisions
  separated from proposal origins and historical alternatives. The old Q3 codes
  are historical only.
- `sushi-classes.html`: a separate bilingual six-candidate comparison, with stable
  **Sushi-only A–F** codes, raw-rice cooking evidence, uncertainties, source links
  and a discussion template recording preferred D. Alternatives and `?` remain
  available for discussion. These codes are separate from
  trip Option A/B and the earlier Q3 codes. Satoru & Akiko / Kyoto Green Cuisine
  are one operator, not two sushi candidates.

For a local preview, run `python -m http.server 8767` in this directory and open
`http://localhost:8767/`. No form, backend, account setup or saved answers are used.

Budget refreshed December 5, 2026 for two adults. Option A: **¥560,910 / ¥759,000 / ¥1,095,720** (minimum / central / maximum), including 5% / 10% / 15% contingency. Option B: **¥660,555 / ¥902,880 / ¥1,300,363**. Exact sums are derived from the three-scenario JPY inputs in `index.html`. USD/CNY use ECB’s December 4, 2026 reference snapshot; rates are not live.

[Budget specification, research record, meal/transport ledgers, roadmap and acceptance criteria](docs/BUDGET.md) distinguish verified published prices, expired benchmarks and April 2027 estimates. No dated lodging quote or April inventory was obtained. Tōka-an package and Mouriya course are not newly selected. Ryokan meals, class lunch and the anniversary dinner are each counted once; no separate matcha class. Tokyo’s published April 2027 accommodation-tax reform is included in Option B. Nothing is merged or published by these changes.

## Preferred schedule and Option B caveat

Option A remains preferred, with six Kyoto and two Hakone nights, April 8–16.
Only its Monday/Tuesday activities are swapped: early Fushimi Inari plus optional
wandering on Monday April 12; preferred Suiren class on Tuesday April 13, targeting
the published 11:00–13:30 slot. Actual April 2027 operation, English interpretation
and each traveler’s personal washing/soaking/cooking of raw grains, seasoning and
cooling must be confirmed before booking. Uji/Tōka-an April 10, the Kyoto anniversary
and Mouriya April 11, and the transfer to Hakone April 14 remain unchanged.

Option B stays selectable with its original nights and April 13 departure. It
cannot take Tuesday Suiren after leaving Kyoto. It needs a Saturday April 10
session IF offered, a carefully reviewed relocation of Uji/Tōka-an (potentially
to Monday April 12), or an alternate compatible class/date. This is a caveat for
review, not a guaranteed or automatically rescheduled arrangement.

## Browser checks

Requires Node.js and Playwright (tested with 1.62.1). In a fresh development
workspace, install test dependencies with `npm install --no-save --package-lock=false playwright`
and `npx playwright install chromium`, then run:

```sh
node tests/experiences.cjs
```

The test starts its own local server, uses system Chromium when available (or
Playwright's Chromium), and accepts `BROWSER_PATH` to select another Chromium
executable. `SCREENSHOT_DIR=/tmp/japan-comparison-shots` optionally saves captures.

Checks cover both languages on the broad and sushi-only comparisons at
320/390/768/1440px, source links and status labels, stable A–F mappings, reply
instructions, keyboard navigation, absence of forms/answer collection, and all
48 itinerary configurations (four widths × A/B × two languages × three currencies).
Budget arithmetic, all three scenarios, contingency, refreshed FX and converted totals are checked explicitly. Dates, maps and unrelated report data are compared against approved itinerary commit `bf26dcd`; sushi candidate history also uses `1458cc4` (history must include both).

Suiren’s official schedule, curriculum, per-person price and reservation terms
were rechecked December 5, 2026; other sources retain their earlier check dates. Published descriptions are not
independent verification of guests' actual rice-cooking participation, and no
April 2027 booking was made. Roujiya's older airKitchen listing returned 404;
the comparison notes this and links its available official and Klook sources.

External requests are blocked in the repeatable browser suite. It does not verify
live provider, map or photo loading. Nothing here deploys or publishes the site.

Latest budget validation (December 5, 2026): all 48 itinerary configurations, 16 comparison configurations and 20 navigation round trips passed in Chrome, with no JavaScript errors or horizontal overflow. Expanded bilingual budget notes and exact central/minimum/maximum currency totals were checked. External requests were blocked.

## Hakone ryokan comparison

`ryokan-comparison.html` compares the original Mikawaya candidate with Yama No
Chaya, Matsuzakaya Honten and Gōra Kadan, in English US / Simplified Chinese.
All remain unselected/unreserved. It distinguishes room-attached outdoor onsen,
two-person bath evidence, seasonal Japanese cuisine, second-night uncertainty
and undated price indicators. No itinerary, budget or preferred experience is
changed. The discussion template copies locally, with manual-copy fallback.

[Specification, evidence, roadmap and acceptance criteria](docs/RYOKAN.md).
Run `node tests/ryokan.cjs` in addition to the existing regression suite;
`SCREENSHOT_DIR` optionally captures all eight mobile/desktop locale layouts.
