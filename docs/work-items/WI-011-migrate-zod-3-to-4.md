# WI-011: Migrate zod 3 → 4 (fixes GHSA-mrhx-c7xc-m3w5)

- Status: In progress
- Type: Chore
- Priority: P2
- Specs: SPEC-001, SPEC-003, SPEC-004
- ADRs: —
- Created: 2026-12-02
- PR: —

## Problem / value

zod < 4.6.6 can exhaust memory validating oversized constrained collections (high). No 3.x fix exists. JSON API bodies are capped at 200 KB, but server actions accept up to 6 MB (`next.config.ts`), so a crafted form post could reach it. Allowlisted in `.github/audit-allowlist.json` until **2027-01-15**.

## Scope

**In:** upgrade to `zod@^4.6.7`; adapt to v4 API changes (error customisation, `.flatten()`/`fieldErrors` shape used by `parseOrThrow` and `src/lib/action.ts`, string format helpers such as `.email()`); keep every user-facing field error message identical.

**Out:** changing validation rules.

## Acceptance criteria

- [ ] `npm run check` passes with no test changes other than additions.
- [ ] Field-error responses keep the same shape `{ error, code, fieldErrors }` (add a test for `parseOrThrow` error mapping first).
- [ ] The zod entry is removed from `.github/audit-allowlist.json` and `npm run audit:gate` passes.

## Notes / risks / links

Write the `parseOrThrow` contract test before upgrading, so the migration has a safety net. Consider lowering `serverActions.bodySizeLimit` to the CSV-import need at the same time.
