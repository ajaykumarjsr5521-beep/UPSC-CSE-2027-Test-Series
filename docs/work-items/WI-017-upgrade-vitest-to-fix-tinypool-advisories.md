# WI-017: Upgrade Vitest to fix the tinypool and mocker advisories

- Status: Done
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-03
- PR: —

## Problem / value

`npm audit` reports 2 critical (`tinypool`, and `vitest` through it) and 1 moderate (`@vitest/mocker`) vulnerability in Vitest 3. They are development-only, so `audit:gate` passes and production is not affected, but they run on developer machines and in CI.

## Scope

**In:** `vitest@^5.1.2`, `vite@^8.4.1` (now a direct dev dependency, so the peer range is explicit), `@vitejs/plugin-react@^6.3.1`, `vite-tsconfig-paths@^6.1.1`, all in one change. `engines.node` goes from `>=20.18` to `>=22.12`, Vitest 5's minimum; CI and the Docker image already use Node 22.

**Out:** rewriting tests beyond what the upgrade needs.

## Acceptance criteria

- [x] `npm audit` reports no high or critical findings (it reports 0 vulnerabilities).
- [x] `npm run check` passes with the same number of tests or more (158 of 158, no test or config changes).

## Notes / risks / links

GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr, GHSA-82fw-gwwq-j7x9, GHSA-qxg6-89mg-rqv8. Check the minimum Node version against `engines`.

Verified on 2026-12-04. Installing the packages one at a time fails with ERESOLVE, because the old tree pins Vite 7 through `@vitest/mocker` 3 and `@vitejs/plugin-react` 4. The fix was to bump all four together and drop the stale lock entries for the Vite, Vitest and Rollup family so npm re-resolves them. Vite 8 bundles with Rolldown instead of Rollup. Vite 8 warned that `vitest.config.ts` was loaded as CommonJS, so it became `vitest.config.mts` (and tsconfig now includes `**/*.mts`); its contents are unchanged.
