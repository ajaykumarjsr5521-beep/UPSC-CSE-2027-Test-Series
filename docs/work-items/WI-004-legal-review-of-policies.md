# WI-004: Legal review of terms, privacy, refund and integrity policies

- Status: Proposed
- Type: Chore
- Priority: P1
- Specs: SPEC-001, SPEC-003, SPEC-004
- ADRs: ADR-0010
- Created: 2026-12-02
- PR: —

## Problem / value

`/terms`, `/privacy` and `/integrity-policy` are templates. Selling paid series and terminating exams on tab switch need policies reviewed by counsel (consumer protection, data protection, GST invoice details).

## Scope

**In:** counsel review of the terms, privacy, refund and integrity policies; accountant review of the `INVOICE_SELLER_*` details; updating the pages.

**Out:** product changes, unless the review requires them; any such change becomes a spec revision.

## Acceptance criteria

- [ ] The reviewed text is live on all three pages, with a "last updated" date.
- [ ] Any required behaviour change is filed as a new work item with a spec revision.

## Notes / risks / links

Blocks go-live.
