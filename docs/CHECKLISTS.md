# Trip preparation checklist specification

Updated 2026-12-31. Standalone public Japan Anniversary Trip 2027 website only.

## Scope and status

Add a prominent **Before we go / 出发前准备** section on the one eight-night itinerary (April 19–27, 2027). Three separate bilingual lists:

1. **Bookings and entry:** flights in/out, review private Kyoto and Hakone hotel records, preferred Suiren class, Tōka-an tea, Mouriya dinner, April 25 rail and ryokan transfer, verify visa requirements **for each passport nationality**, and apply if required.
2. **Other pre-trip tasks:** passport validity, Visit Japan Web, insurance, cards/cash, eSIM, offline directions and translation, airport transfers, luggage forwarding, meal and dietary checks, private offline backups, weather review and travel alerts.
3. **Packing:** documents, cards/yen, chargers, walking shoes, layered clothing for late April in Kyoto/Hakone, rain protection, socks/laundry, dinner clothing, daybag, medicine, toiletries, sun protection, onsen personal supplies, shopping bag, suitcase space.

**Hotels have been selected** publicly: The Gate Kyoto April 19–25 and Gōra Kadan April 25–27. The public list does not publish booking confirmations, room names, paid rates, personal details, cancellation deadlines, or login credentials. The hotel tasks mean *review private records*, not *make a booking*. Other activities/flights are still unconfirmed and should not start marked complete.

## Visa/entry references

- [Japan Ministry of Foreign Affairs — Visa Exemption Arrangements](https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html): entry visa depends on **passport nationality**, duration and travel purpose, not residence in the US. Don't infer citizenship from a location or prior correspondence.
- [Japan MOFA — Visas](https://www.mofa.go.jp/j_info/visit/visa/index.html): official visa requirements and application process, if necessary.
- [Visit Japan Web — Japan Digital Agency](https://services.digital.go.jp/en/visit-japan-web): online arrival procedures for immigration and customs. Its website provides current access and registration instructions.
- [Japan consular visa FAQ](https://www.sf.us.emb-japan.go.jp/itpr_en/e_m02_01_08.html) and [Japan Embassy US](https://www.us.emb-japan.go.jp/itpr_en/visa-faq.html): passport and visa requirements should be confirmed against relevant nationality and transit airports.

These sources were reviewed December 31, 2026. Requirements may change before April 2027. **Completing the visa checkbox does not itself confirm eligibility or issuance**; the checklist is advisory, not legal or immigration guidance.

## Privacy and persistence

- Public checkboxes represent only generic tasks. Only IDs from a hardcoded whitelist are stored in browser localStorage under `japan-anniversary-2027-checklist-v1`.
- No forms for names, emails, nationalities, reservation numbers, monetary values or document uploads. No personal booking data enters the public repository, browser storage or any analytics service.
- Progress is local to a single browser/device, **not synced to the private Apple Numbers workbook or across devices**. Clearing browser data resets it. Incognito or blocked storage may not persist between visits.
- Default status: **all tasks unchecked**, including hotel-record review and visa checks. Never pre-fill from private confirmations or infer visa exemption.
- Bilingual switching re-renders labels but preserves task IDs. Reset confirmation is required before clearing all check marks.
- Clear labels that a check mark means the visitor marked "done or not applicable"; it is not independently verified booking status.

## Acceptance criteria

- [x] Separate booking/visa, pre-trip and packing lists on main itinerary.
- [x] EN-US and Simplified Chinese content; 38 tasks across 3 sections.
- [x] Accessible native checkboxes with semantic group headings, descriptive labels and visible keyboard focus.
- [x] Check marks and progress counters persist across locale toggles and refresh only on this device, with a clear-all control.
- [x] No private booking data or assumed visa nationality. Official source links included.
- [x] Responsive compact layout and printed list; no new user account/backend or vendor connections.
- [x] GitHub Actions browser regression and privacy checks passed; screenshot captures saved for desktop/mobile EN/zh, but not manually reviewed.
- [ ] User approves PR before public merge/deployment.

## Test scenarios

Run `node tests/experiences.cjs`, `node tests/ryokan.cjs`, and `node tests/privacy.cjs`. Check 320, 390, 768 and 1440 widths in EN/zh, with USD/JPY/CNY unaffected. Assert 3 groups, 38 inputs, 0 default checks, official MOFA and Visit Japan Web links, persisted generic-only progress, dismiss and accept reset, no JavaScript exceptions or horizontal overflow.

No requirement is being added to the private booking tracker; this is a public, locally stored personal reminder list with no access to confirmations.
