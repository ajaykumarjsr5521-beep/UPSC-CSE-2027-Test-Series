# WI-013: Upgrade Prisma 6 → 7 (fixes deepmerge-ts and effect advisories)

- Status: Proposed
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: ADR-0003
- Created: 2026-12-02
- PR: —

## Problem / value

prisma@6 pulls in `@prisma/config` with `deepmerge-ts` (GHSA-ggr8-5vv4-36mx) and `effect` (GHSA-7589-6fvf-x4pw). These are reached only by CLI and config loading, not by request handling. Prisma 7 fixes them, and Prisma 6 already warns that `package.json#prisma` is deprecated. Allowlisted until **2027-01-31**.

## Scope

**In:** `prisma` + `@prisma/client` 7; move seed config to `prisma.config.ts`; follow the Prisma 7 upgrade guide (generator and output changes, driver adapters if required); keep migrations untouched.

**Out:** schema changes.

## Acceptance criteria

- [ ] `npx prisma validate`, `migrate deploy` on a fresh database, the seed smoke test and `npm run check` pass.
- [ ] The deepmerge-ts and effect entries are removed from `.github/audit-allowlist.json`.

## Notes / risks / links

Datastore client major: verify transaction and `SELECT … FOR UPDATE` behaviour via the payments and attempts integration tests (SPEC-001, SPEC-003). Schedule separately from WI-012.
