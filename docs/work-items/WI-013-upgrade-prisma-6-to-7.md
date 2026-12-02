# WI-013: Upgrade Prisma 6 → 7 (fixes deepmerge-ts and effect advisories)

- Status: In progress
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: ADR-0003, ADR-0013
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

## Tasks

- [ ] T1 — ADR-0013 (Proposed) recording the adapter, generator and config decisions.
- [ ] T2 — Install `prisma@7`, `@prisma/client@7`, `@prisma/adapter-pg@7`, `pg`; generator `prisma-client` → `src/generated/prisma` (git-ignored); `prisma.config.ts`; remove `package.json#prisma` and the schema `url`.
- [ ] T3 — `src/server/db.ts` uses `PrismaPg` (pool max from `DATABASE_POOL_MAX`, 5 s connect timeout); move all `@prisma/client` imports to `@/generated/prisma/client`.
- [ ] T4 — Verify `.env` loading never overrides test env (tests must hit `upsc_test`).
- [ ] T5 — `npm run check`, build, fresh-DB `migrate deploy` + seed, runtime smoke test.
- [ ] T6 — Dockerfile: CLI install stage, config in image; build the image and run it against a throwaway database (migrate + `/api/health`).
- [ ] T7 — Docs (DEPLOYMENT TLS/pool, README, AGENTS.md), remove allowlist entries, ADR-0013 → Accepted.

## Notes / risks / links

Datastore client major: verify transaction and `SELECT … FOR UPDATE` behaviour via the payments and attempts integration tests (SPEC-001, SPEC-003). Schedule separately from WI-012.
