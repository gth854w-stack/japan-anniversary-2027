# Repository agent instructions

This repository is the **public standalone Japan Anniversary Trip 2027 website**. It is **not** the private Our Travel Planner application. Respect the privacy and authorization requirements in README.md, docs/PRIVATE_WORKFLOW.md and docs/OPTIONS.md.

## User-facing project communication

**Every project response must end with an explicit action or decision for the user.**
- If approval is needed, present exactly what will happen and offer **Approve / Proceed** and **Request changes / Decline** choices. Use real interactive controls where supported; otherwise give clearly actionable reply choices.
- If information is needed, end with a direct question specifying the response required.
- If no approval or answer is needed, end with a clear next step for the user (or explicitly state that no user action is required).
- Do not imply a GitHub PR has been merged or a website deployed without verified evidence. Do not repeatedly ask for approval the user already provided for the exact action.
- A prior approval to draft a feature or run tests does **not** independently approve merging or publishing. Obtain explicit authorization for that step.

## Engineering

- Implement on a feature branch, add automated tests, and create a draft PR. Never merge or publish without explicit approval.
- English (US) and Simplified Chinese, mobile/accessibility, locale-preserving links, and clear provisional vs confirmed labels are required.
- Public GitHub Pages must not receive personal booking identifiers, credentials, traveler identities, contact details, detailed room assignments, receipts, invoices or user-uploaded confirmations. **User explicitly permits publishing prices, quoted/estimated amounts and actual paid amounts** (Dec 31, 2026); label settlement versus quotation and FX assumptions accurately.
- User-facing financial comparisons should be in USD first; show source JPY and conversion date separately when useful, without pretending estimated FX is a settled USD payment.
- The user uses Apple Numbers for the private booking tracker: avoid Excel-only macros, linked external connections and unsupported formulas.
- Keep the single April 19–27, 2027 eight-night trip; Kyoto dates remain provisional, Gōra Kadan is selected for the April 25–27 Hakone segment. Do not resurrect the canceled separate matcha workshop or old Tokyo trip option.
