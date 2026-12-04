# WI-004: Owner review of terms, privacy, refund and integrity policies (no lawyer or CA)

- Status: In progress
- Type: Chore
- Priority: P1
- Specs: SPEC-001, SPEC-003, SPEC-004 · Work items: WI-022
- ADRs: ADR-0010
- Created: 2026-12-02
- PR: —

## Problem / value

`/terms`, `/privacy` and `/integrity-policy` are templates. Selling paid series and terminating exams on tab switch need policies reviewed by counsel (consumer protection, data protection, GST invoice details).

## Scope

**In:** the maintainer writes and reviews the policies and receipt details. Decided 2026-12-03: seller is an individual, users must be 18+, refunds within 7 days of payment, and no lawyer or chartered accountant will be engaged (this replaces the earlier counsel and accountant review). The policy text and app changes are in WI-022.

**Out:** product changes, unless the review requires them; any such change becomes a spec revision.

## Acceptance criteria

- [x] Plain-language text, with a "last updated" date, is on all three pages (WI-022).
- [ ] The maintainer has read the final pages and set `INVOICE_SELLER_*`, `CONTACT_EMAIL`, `CONTACT_PHONE` and `GRIEVANCE_NAME`.
- [ ] The maintainer has checked GST registration needs on the GST portal and the DPDP Rules start dates.
- [ ] Any required behaviour change is filed as a new work item with a spec revision.

## Notes / risks / links

Blocks go-live. Risk accepted by the maintainer: no professional has reviewed the text. Get help if a legal notice, data breach or serious payment dispute arrives.
