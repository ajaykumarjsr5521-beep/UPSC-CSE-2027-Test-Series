# WI-022: Plain-language policies, proof of consent, 18+ and fuller deletion

- Status: In review
- Type: Feature
- Priority: P1
- Specs: SPEC-004
- ADRs: ADR-0008
- Created: 2026-12-03
- PR: —

## Problem / value

The terms and privacy pages were templates, registration kept no record of what a user agreed to, and account deletion left support text and email addresses behind. The maintainer decided on 2026-12-03 to run the service as an individual, 18+ only, with a 7-day refund, and to write and review the policies without a lawyer or accountant (WI-004).

## Scope

**In:** terms and privacy text from those decisions; seller and complaints contact from the environment; an 18+ checkbox; storing when and which terms version a user accepted; removing support text and email-log addresses on deletion; pruning addresses from old emails; removing overstated marketing lines from the seed catalogue.

**Out (non-goals):** enforcing the refund window in code (refunds stay an admin decision), asking existing users to accept again, a data-export feature, cookie banners (only a sign-in cookie is set).

## Acceptance criteria

- [x] SPEC-004 AC-2 (revised), AC-10, AC-11 and AC-12.
- [x] The terms state the 7-day refund, the minimum age, the free retake after an accidental termination, and Indian law; the privacy page states purposes, recipients, retention and deletion.
- [x] Full suite passes against Postgres 16 (160 tests, 2026-12-04; a temporary local server, as Docker was down).

## Notes / risks / links

- The policy text has had no legal review, by the maintainer's choice. Re-read it whenever a rule changes; in particular check the DPDP Rules before 13 May 2027.
- Policy pages show `CONTACT_EMAIL`, `CONTACT_PHONE` and `GRIEVANCE_NAME` only when set. Set them, and `INVOICE_SELLER_NAME`/`ADDRESS`, before launch (DEPLOYMENT.md checklist).
- Existing databases keep the old catalogue wording, because the seed never overwrites a series. Edit those lines in `/admin/series`.
- Accounts created before this change have no consent record (null columns).
