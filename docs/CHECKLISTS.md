# Numbered public checklist and centrally tracked trip status

Updated December 31, 2026. The public standalone Japan 2027 itinerary displays **38 bilingual checklist items** with stable references and explicit completion status. The public planning status is maintained in version-controlled `trip-status.js` in this repository, not transient browser storage.

## Numbering and current progress

- **B01–B11**: 11 booking, visa and entry tasks. **B03 The Gate Kyoto** and **B04 Gōra Kadan** are marked complete because their reservations were confirmed by the travelers. No other booking status is inferred.
- **T01–T12**: 12 other pre-trip tasks, initially incomplete.
- **P01–P15**: 15 packing tasks, initially incomplete.

**Never renumber an existing task.** Add new items using previously unused IDs, preserve established codes across name/translation changes, and write tests for each change. A status is not proof of a visa or reservation; it is the traveler's reported planning completion.

## How updates work

1. The user asks ChatGPT to mark a numbered item complete or provides a booking confirmation. ChatGPT reads the actual current repository file, checks the corresponding task and edits only its `done` boolean and, if appropriate, sanitized task wording.
2. The change is committed in GitHub via the agreed review/approval process and deployed to GitHub Pages, after which **all website visitors and browsers see the same completion status**. The website is public: task completion is publicly visible.
3. The static website **does not permit direct check/uncheck or upload**. There is no authentication, database, GitHub token in JavaScript, or browser-state synchronization. Unchecking also requires a GitHub update.
4. The public checklist status is the source of truth for this website. Changes require a repository update and deployment. The website never attempts to synchronize with an external checklist system.

Example instruction: “Mark **B05** complete; Suiren is booked.” The assistant should use the current repository data and avoid committing names, reservation IDs, receipts, booking documents, passwords, passports or personal travel contacts.

## Visa sources

- [Japan MOFA visa requirements](https://www.mofa.go.jp/j_info/visit/visa/index.html)
- [Japan MOFA visa exemption list](https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html)
- [Japan Digital Agency Visit Japan Web](https://services.digital.go.jp/en/visit-japan-web)

Visa entry rules depend on the two travelers' passport nationalities and may change. Never mark the visa application item completed until the traveler confirms it is completed or not applicable.

## Testing and acceptance criteria

- [x] Three full numbered lists, 38 stable references, English US and Simplified Chinese.
- [x] Exactly two checked booking references, **B03** and **B04**.
- [x] Visually accessible read-only checkmarks and per-group / overall progress.
- [x] No website-local completion storage, no private confirmation data and no public account or admin interface.
- [x] Budget from the prior PR retains publicly approved actual Kyoto price and labeled Hakone estimate.
- [ ] Automated browser and privacy tests pass for this PR.
- [ ] Traveler approves merge/deployment separately.

## Disclosure boundary

Published checklist statuses reveal that two named hotels have been booked. This disclosure is intentional, as requested by the traveler. Price information is also publicly approved. Do not publish guest names, hotel confirmation numbers, personal contact information, booking correspondence, access credentials, credit-card numbers or full invoices.
