# Private itinerary overlay and offline-guide roadmap

This is a design and operating workflow, not an implemented import feature.
There is no email authorization, public upload, browser storage of confirmations,
new backend or custom cryptographic implementation.

## Boundary

| Public repository / website | Private, outside this checkout |
|---|---|
| Sanitized itinerary dates, generic activities, supplier URLs, research dates, **user-approved monetary amounts**, and uncertainties | Traveler identities, contact information, confirmation references, tickets, seat numbers, actual room/package records, receipt documents, payment identifiers and payment credentials |
| Planned / preferred / selected labels | Exact confirmation status and proof |
| Clearly sourced public prices, including actual confirmed charges where explicitly permitted; separate quoted JPY from converted USD estimates | Full reservation correspondence, room assignments, receipts, detailed personal booking records, refunds and payment method identifiers |
| Generic provisional transfer plan | Personal arrival time, pickup arrangements, document scans and emergency contacts |

Only the user-approved public planning dates and hotel selection inform this
replan. The private confirmation document is not needed to implement or test it;
never copy it into source, issues, PR descriptions, logs, screenshots or fixtures.

## Workflow available now

1. Keep private records in an established password-manager/document vault or an
   OS-encrypted local folder **outside the repository and any Pages output**.
   Use the user's existing secure backup method; do not build encryption here.
2. Use three **private shared Apple Notes checklists** for booking/visa, other pre-trip, and packing progress. Notes stay independent of the public website, with no browser-based task data or public collaboration links. The existing private booking tracker and secure document vault hold confirmation details; never paste them into public issues.
3. Reconcile the budget using verified actual charges and separately qualified estimates. The user explicitly permits displaying **prices and monetary totals** publicly. Count included hotel meals, class lunch, commemorative dinner, taxes and transport exactly once; never mislabel a quoted price as a paid charge. The retired model is not a spending cap.
4. Before sharing a public update, review a separate **sanitized export** containing
   only explicitly approved dates, activities, supplier links, monetary amounts, and planning notes.
   Never copy the private data folder into a public build or rely on minification,
   a hidden URL, robots.txt, noindex or an unpublished branch for confidentiality.
5. Review the staged diff before commit. Defensive ignore rules help prevent
   accidents, but are not an access-control boundary. Private documents should
   never enter git, including its history.

## Future private overlay architecture — separate authorization required

Keep public content read-only and independently usable. A future local-only tool
could join the public activity identifiers with private overlay data in memory,
then generate a traveler-only guide. It must run outside GitHub Pages, avoid
telemetry and network submission, and write only to the protected private folder.
No public fetch URL, spreadsheet link, credential, invoice, response endpoint or
private data bundle should be committed.

Evaluate an encrypted client-side import only as a separately authorized project:
use established, maintained libraries and a reviewed threat model; define key
handling, browser storage, error/log redaction, dependency trust and the limits
of executing code downloaded from a public site. Do not add an import widget or
request secret values in this public guide now. Existing library use and secure
implementation review are the scope of any future engineering work.

## Offline and print roadmap

- Public offline export: package the sanitized guide, local styles and approved
  assets; replace network maps/photos with clear offline availability notes.
  This is future work, not a claim that today's map works offline.
- Private print/download: a local-only exporter could produce a private HTML/PDF
  or print view with confirmations and actual costs. Save it only in the protected
  folder, not the public checkout, Pages deployment, test artifacts or PR.
- Provide an explicit public/private output choice, redaction preview and
  confirmation before any future sharing step. Test with synthetic records only.

## Current implementation status

Documentation and separation rules only. The public site collects no personal
answers, imports no files, stores no confirmations and makes no reservation.
Planned means provisional, preferred/selected means a choice, and confirmed
privately means the traveler checks evidence outside the public guide. Other
lodging and flight bookings must not be inferred from selected public dates.

## Monetary disclosure policy (user directive, 2026-12-31)

Prices—confirmed, quoted and estimated—are **not treated as confidential by the traveler**. The budget may display the Kyoto hotel card charge in USD and the Gōra Kadan JPY quote (converted at a labeled historical rate). This does NOT authorize exposing reservation codes, traveler names, contact details, account login IDs, receipts, full confirmation text, payment credentials, full card numbers, detailed room/package choices, or personal arrival logistics. Retain provenance, currency, FX date and actual-paid-vs-estimated labels. Never publish original booking documents or a spreadsheet containing private identifiers.
