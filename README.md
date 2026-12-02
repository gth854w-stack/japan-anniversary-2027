# japan-anniversary-2027

Standalone static travel report with no build step:

- `index.html`: bilingual itinerary with both trip options and USD/JPY/CNY controls.
  Tōka-an in Uji and Mouriya Gion are preferred, not reserved. The separate matcha
  workshop is removed; the sushi operator is undecided.
- `experiences.html`: the earlier four-category comparison, with approved decisions
  separated from proposal origins and historical alternatives. The old Q3 codes
  are historical only.
- `sushi-classes.html`: a separate bilingual six-candidate comparison, with stable
  **Sushi-only A–F** codes, raw-rice cooking evidence, uncertainties, source links
  and a blank reply template. `?` means undecided. These codes are separate from
  trip Option A/B and the earlier Q3 codes. Satoru & Akiko / Kyoto Green Cuisine
  are one operator, not two sushi candidates.

For a local preview, run `python -m http.server 8767` in this directory and open
`http://localhost:8767/`. No form, backend, account setup or saved answers are used.

Original budget totals and category allowances are preserved, explicitly marked
for re-estimation after current supplier quotes and a sushi decision. Removed
workshop fees and previous vendors' specific prices are not carried into new
recommendations. All bookings and April 2027 availability remain unconfirmed.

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
compared against pre-decision commit `08cdd84` (history must include that commit).

Provider sources were reviewed December 1, 2026. Published descriptions are not
independent verification of guests' actual rice-cooking participation, and no
April 2027 booking was made. Roujiya's older airKitchen listing returned 404;
the comparison notes this and links its available official and Klook sources.

External requests are blocked in the repeatable browser suite. It does not verify
live provider, map or photo loading. Nothing here deploys or publishes the site.
