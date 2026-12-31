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
| April 27 | Tuesday | Hakone → HND only if the eventual flight schedule permits |

All three Kyoto experiences remain preferred and unbooked. Suiren's published
curriculum is accepted. The exact steps performed by guests remain independently
unverified, without reopening or blocking that selection. No separate matcha
workshop is planned. The celebration occurs during this proposed trip, not on an
earlier fixed anniversary date.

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

## Trip preparation checklist

`index.html` now includes three bilingual, accessible checklists: **Bookings and entry** (including nationality-dependent visa verification), **Other pre-trip tasks**, and **Packing**. `trip-checklists.js` renders 38 generic tasks and saves only checked task IDs in the browser's `localStorage` on that particular device. The site does not collect passport numbers, nationality, flight details, confirmation codes, receipts, or private booking information. No server sync exists. Users may export/import a small anonymous JSON file of checked task IDs to restore progress on another device; changes are otherwise local. Clearing site data clears the checklist; a reset control removes the saved progress. Completion is user-entered and **not** evidence of a reservation, visa, payment, or arrival eligibility. Read `docs/CHECKLISTS.md` for requirements, sources and acceptance criteria.

## Public price disclosure and checklist longevity

Per the user (December 31, 2026), prices and actual/estimated totals are not considered private. This permission does not extend to names, confirmation identifiers, receipts, passwords, room/package choice or payment credentials. USD is primary; the Gōra Kadan reference uses the existing dated ECB historical cross rate, not a settled dollar transaction.

Checklist completion survives ordinary site updates when deployed to the same GitHub Pages origin and task IDs/storage key remain unchanged. Back up locally with **Export checklist backup** and restore via **Import backup**; the versioned JSON contains only generic task IDs, never user documents or hotel credentials. No automatic iCloud synchronization is implemented.
