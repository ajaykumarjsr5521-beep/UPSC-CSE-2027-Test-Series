# WI-011: Migrate zod 3 → 4 (fixes GHSA-mrhx-c7xc-m3w5)

- Status: Done
- Type: Chore
- Priority: P2
- Specs: SPEC-001, SPEC-003, SPEC-004
- ADRs: —
- Created: 2026-12-02
- PR: —

## Problem / value

zod < 4.6.6 can exhaust memory validating oversized constrained collections (high). No 3.x fix exists. JSON API bodies are capped at 200 KB, but server actions accept up to 6 MB (`next.config.ts`), so a crafted form post could reach it. This was allowlisted in `.github/audit-allowlist.json` until 2027-01-15; the entry is now removed.

## Scope

**In:** upgrade to `zod@^4.6.7`; adapt to v4 API changes; keep every user-facing field error message identical.

**Out:** changing validation rules or wording (WI-014).

## Acceptance criteria

- [x] `npm run check` passes with no test changes other than additions (84 tests).
- [x] Field-error responses keep the same shape and text: `tests/unit/validation-contract.test.ts` (25 inline snapshots, recorded on zod 3.25 in a separate earlier commit) passes unchanged on zod 4.6.7.
- [x] The zod entry is removed from `.github/audit-allowlist.json` and `npm run audit:gate` passes.

## Outcome (2026-12-02)

- **Contract first:** the snapshot test pins field errors for invalid input and parsed output (defaults, coercion, transforms) for valid input across the password, register, profile, question, test, series and pattern schemas.
- **API changes:** only `z.literal(true, { errorMap })` → `{ error }` (2 places: attempt consent, terms acceptance).
- **Message wording:** zod 4 rewords its default messages (e.g. "Required" → "Invalid input: expected string, received undefined"), which changed 6 of the 7 contract tests. `src/lib/zod.ts` installs a global `customError` that reproduces the zod 3 wording. Schema-level messages still take precedence. All imports now go through `@/lib/zod`, and ESLint forbids importing `zod` directly, so the map is always installed.
- **Verified:** typecheck, lint, the full test suite, a production build, the job runner (tsx path alias), and `migrate deploy` + seed on a fresh database.
- **Not done:** lowering `serverActions.bodySizeLimit` (6 MB, needed by CSV import). zod 4 removes the advisory itself; a tighter per-route limit is noted in WI-014.

## Notes / risks / links

The contract also exposed poor existing messages (e.g. "Expected number, received nan" on empty number fields); see WI-014.
