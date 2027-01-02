# Japan commemorative trip 2027

A standalone public, bilingual visit guide. No build step, backend, accounts,
preference uploads, or reservation import is required.

## Current public plan

One **eight-night itinerary**, April 19–27, 2027: The Gate Hotel Kyoto Takasegawa
selected for six Kyoto nights (April 19–25) and Gōra Kadan selected for two
Hakone nights (April 25–27). **Flight plans are still unconfirmed.** No hotel confirmation status, private room/category, booking references, or source documents are published. Hotel **prices and amounts** are displayed separately in the public budget by user permission. The previous longer route is retired;
its history remains in git rather than the current public guide.

Proposed sequence, subject to vendor availability and transport:

| Date | Day | Plan |
|---|---|---|
| April 19 | Monday | Provisional arrival in Kyoto |
| April 20 | Tuesday | Preferred Suiren sushi class, published 11:00–13:30 slot if offered |
| April 21 | Wednesday | Kiyomizu-dera and Higashiyama |
| April 22 | Thursday | Uji, Byōdō-in and preferred Tōka-an |
| April 23 | Friday | Early Fushimi Inari, optional Arashiyama |
| April 24 | Saturday | Preferred commemorative Mouriya Gion dinner |
| April 25 | Sunday | Kyoto → Odawara → Gora; selected Hakone base |
| April 26 | Monday | Low-pressure Hakone, optional walk/lake and onsen time |
| April 27 | Tuesday | Hakone → HND; optional Odakyu Romancecar GSE via Shinjuku if flight departure permits; otherwise use the more direct Shinkansen via Shinagawa |

All three Kyoto experiences remain preferred and unbooked. Suiren's published
curriculum is accepted. The exact steps performed by guests remain independently
unverified, without reopening or blocking that selection. No separate matcha
workshop is planned. The celebration occurs during this proposed trip, not on an
earlier fixed anniversary date.

## Optional Romancecar rail moment

The Experiences / Moments section includes a separate bilingual **Odakyu Romancecar GSE** option for the Hakone → Tokyo transfer on **April 27, 2027**. The official [Romancecar information and ticket entry](https://odakyu-global.com/passes/romancecar/) explains GSE observation seats (16 front and 16 rear) and ticket requirements. Subject to unchanged booking rules, limited-express seats open at **10:00 JST March 27, 2027** (one month prior). **Do not buy train tickets until the return flight has been confirmed** and airport-transfer margin checked. Romancecar terminates in Shinjuku, requiring onward travel to Haneda; Shinkansen via Odawara/Shinagawa is usually more direct. Nothing is booked.

## Pages and budget

- `index.html`: the single itinerary, selected experiences, map and status legend.
- `experiences.html`: bilingual options index linking individual research pages.
- `kyoto-hotels.html`: The Gate Kyoto selected; the other three hotels remain research history, without private room/booking/payment data.
- `tea-ceremony.html`: Tōka-an preferred and former Uji/Kyoto ceremony alternatives.
- `wagyu-dinner.html`: Mouriya Gion preferred and historical dining/cooking alternatives.
- `sushi-classes.html`: all six A–F sushi research candidates, with Suiren D preferred.
- `ryokan-comparison.html`: Gōra Kadan selected; other hotels historical, unselected.
- The separate matcha-workshop comparison and redundant original sushi category are retired from current public pages. Earlier proposals remain in repository version history.

The previous **¥759,000 whole-trip estimate is retired**. The public budget now shows the actual USD Kyoto hotel card charge (US$2,655.19), the Gōra Kadan JPY quoted total (¥416,000; approximately US$2,583.05 at the stored ECB December 4, 2026 snapshot), and a clearly qualified accommodation-only subtotal of approximately **US$5,238.24**. Flights, classes, dining, transfers and other expenses remain unpriced. No invented full-trip total is shown.

See [budget status and reconciliation](docs/BUDGET.md), [private-only workflow and
offline roadmap](docs/PRIVATE_WORKFLOW.md), and [ryokan research status](docs/RYOKAN.md).

## Validation and preview

Requires Node.js and Playwright. In a fresh test workspace:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/experiences.cjs
node tests/ryokan.cjs
```

The tests start their own localhost servers and use system Chromium when
available; `BROWSER_PATH` can select another Chromium executable. Set
`SCREENSHOT_DIR` to a directory **outside the checkout**, for example
`/workspace/scratch/issue11/screenshots`, to capture desktop and mobile layouts.
Only public page content is captured.

Coverage includes EN/简体中文, USD/JPY/CNY references at 320/390/768/1440px,
calendar/day/night counts, the single-plan invariant, selected experiences,
source alignment, all comparison pages, locale-preserving navigation,
accessibility, clipboard/manual fallback and public-data boundaries.
The issue #11 regression run passed 24 itinerary configurations, 16 experience/sushi
comparison configurations, 8 ryokan configurations and 20 navigation round trips.
No JavaScript exceptions or horizontal overflow were found. Desktop English and
mobile Chinese previews were visually inspected.

External resources are blocked by the repeatable browser suite. Live requests to
Suiren and Gōra Kadan were also denied by the environment proxy (403), so late-April
availability, current prices, closures and map/photo loading are not claimed as
verified. Supplier research dates are retained as historical evidence; scheduling
constraints come only from the sanitized issue #11 instructions.

For a personal local preview, run `python -m http.server 8767` and open
`http://localhost:8767/`. Starting this server does not deploy the website.

Only a feature branch and PR are prepared. Merge and publication require separate
user authorization. No reservation, private-data upload or email connection is
part of this implementation.

## Options navigation and Kyoto lodging research

See [options design, research ledger and acceptance criteria](docs/OPTIONS.md). Each relevant itinerary experience card links directly to its own bilingual research page; the main options index provides an overview. Private confirmations and prices remain outside the repository. Tests for new pages and navigation are in `tests/experiences.cjs`.

## Public numbered checklists

The bilingual itinerary now contains **three full numbered task lists**: **B01–B11** for booking and visa tasks, **T01–T12** for other pre-trip preparation and **P01–P15** for packing. Completion status is centrally tracked by version control in `trip-status.js` so a confirmed booking can be marked off in a GitHub update and appears on the site for every device. The Gate Kyoto (**B03**) and Gōra Kadan (**B04**) are completed; other tasks remain open. The page shows read-only checkboxes; check marks are not written to localStorage.

Use the stable IDs in ChatGPT (e.g. “mark B05 complete”) to request updates. GitHub changes and Pages deployment follow the project’s approval process. Never publish personal confirmation numbers or guest data.

See [checklist specification](docs/CHECKLISTS.md).
