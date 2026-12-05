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

Original budget totals and category allowances are preserved, explicitly marked
for re-estimation after current supplier quotes. Suiren’s published reference is
¥16,500 tuition + ¥7,700 English interpretation per person = ¥24,200 per person
or ¥48,400 for two, if both interpretation surcharges apply. Rechecked December 5,
2026; it is not a confirmed April 2027 quote or a recalculated trip total. Removed
workshop fees and previous vendors' specific prices are not carried into new
recommendations. All bookings and April 2027 availability remain unconfirmed.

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
Budget totals/category amounts, dates, maps and unrelated report data are
compared against pre-decision commit `1458cc4` (history must include that commit).

Suiren’s official schedule, curriculum, per-person price and reservation terms
were rechecked December 5, 2026; other sources retain their earlier check dates. Published descriptions are not
independent verification of guests' actual rice-cooking participation, and no
April 2027 booking was made. Roujiya's older airKitchen listing returned 404;
the comparison notes this and links its available official and Klook sources.

External requests are blocked in the repeatable browser suite. It does not verify
live provider, map or photo loading. Nothing here deploys or publishes the site.
