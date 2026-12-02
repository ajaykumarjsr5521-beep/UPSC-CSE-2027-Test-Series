# WI-005: Replace or review the sample question bank before launch

- Status: Proposed
- Type: Chore
- Priority: P1
- Specs: —
- ADRs: —
- Created: 2026-12-02
- PR: —

## Problem / value

All seeded questions are original sample content (`Question.isSample = true`), written without subject-expert review. Selling tests with unreviewed questions risks wrong keys and refunds.

## Scope

**In:** expert review or replacement through the admin portal or CSV import; publishing reviewed versions; unpublishing or archiving sample-only tests; setting real prices.

**Out:** new question types (Mains).

## Acceptance criteria

- [ ] No published paid test contains `isSample = true` questions (verified by a SQL query recorded here).
- [ ] Every published test has passed the draft → review → approve → publish workflow.

## Notes / risks / links

Republishing creates new `TestVersion`s; past attempts are unaffected (ADR-0005).
