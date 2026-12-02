# WI-012: Upgrade Next.js 15 → 16 (fixes bundled postcss advisories)

- Status: Proposed
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: ADR-0002
- Created: 2026-12-02
- PR: —

## Problem / value

next@15 bundles postcss 8.4.31 with two high advisories (GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849). Exposure is low: postcss only processes our own CSS at build time. The fix requires next 16. Allowlisted until **2027-01-31**.

## Scope

**In:** `next`, `eslint-config-next` to 16; follow the official upgrade guide (`next lint` is deprecated, so move to the ESLint CLI; check async request APIs, caching defaults, `output: "standalone"` and the CSP in `next.config.ts`).

**Out:** adopting new Next features.

## Acceptance criteria

- [ ] `npm run check` and `npm run build` pass; the smoke test of `/`, `/series/[slug]`, `/tests/[testId]`, the exam flow and checkout (sandbox) passes on `next dev`.
- [ ] The postcss entries are removed from `.github/audit-allowlist.json`.

## Notes / risks / links

Framework major: if any architectural behaviour changes (rendering or caching model), record it in a new ADR. Do it after WI-011, so only one major changes at a time.
