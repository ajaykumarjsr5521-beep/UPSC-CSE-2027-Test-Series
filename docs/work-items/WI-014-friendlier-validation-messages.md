# WI-014: Friendlier validation messages on forms

- Status: In review
- Type: Feature
- Priority: P3
- Specs: SPEC-004
- ADRs: —
- Created: 2026-12-02
- PR: —

## Problem / value

Many fields fall back to zod's generic messages, now preserved by `src/lib/zod.ts`. Users and admins see text such as "Expected number, received nan" (an empty number field), "Required", "String must contain at least 3 character(s)" or "Invalid enum value. Expected 'EASY' | 'MEDIUM' | 'HARD', received 'X'". `tests/unit/validation-contract.test.ts` lists every current message.

## Scope

**In:** plain-language messages (e.g. "Enter a number.", "This field is required.", "Use at least 3 characters.", "Choose an option."), either per field or by changing the shared map in `src/lib/zod.ts`; update the contract snapshots deliberately in the same PR; revise the affected specs' acceptance criteria if any are worded around messages. Also consider a tighter `serverActions.bodySizeLimit` (currently 6 MB for CSV import).

**Out:** changing what is valid.

## Acceptance criteria

- [x] No user-facing field error contains "nan", "enum", "character(s)" or a raw type name (asserted by a test over the contract inputs).
- [x] Contract snapshots are updated in the same PR, with the old → new wording visible in review.

## Notes / risks / links

This is a behaviour change, so it was kept out of the WI-011 upgrade on purpose.

`serverActions.bodySizeLimit` stays at 6 MB: CSV import accepts files up to 5 MB (SPEC-005 FR-9).
