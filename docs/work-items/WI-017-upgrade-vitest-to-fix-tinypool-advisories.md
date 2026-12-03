# WI-017: Upgrade Vitest to fix the tinypool and mocker advisories

- Status: Proposed
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-03
- PR: —

## Problem / value

`npm audit` reports 2 critical (`tinypool`, and `vitest` through it) and 1 moderate (`@vitest/mocker`) vulnerability in Vitest 3. They are development-only, so `audit:gate` passes and production is not affected, but they run on developer machines and in CI.

## Scope

**In:** upgrade Vitest 3 → 5, plus the Vite plugins it requires. Dependabot has branches for `vitest`, `@vitejs/plugin-react` and `vite-tsconfig-paths`; they probably need to land together.

**Out:** rewriting tests beyond what the upgrade needs.

## Acceptance criteria

- [ ] `npm audit` reports no high or critical findings.
- [ ] `npm run check` passes with the same number of tests or more.

## Notes / risks / links

GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr, GHSA-82fw-gwwq-j7x9, GHSA-qxg6-89mg-rqv8. Check the minimum Node version against `engines`.
