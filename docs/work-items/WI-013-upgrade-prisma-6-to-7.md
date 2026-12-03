# WI-013: Upgrade Prisma 6 → 7 (fixes deepmerge-ts and effect advisories)

- Status: Done
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: ADR-0003, ADR-0013
- Created: 2026-12-02
- PR: —

## Problem / value

prisma@6 pulled in `@prisma/config` with `deepmerge-ts` (GHSA-ggr8-5vv4-36mx) and `effect` (GHSA-7589-6fvf-x4pw). These are reached only by CLI and config loading, not by request handling. Prisma 6 also warned that `package.json#prisma` is deprecated.

## Scope

**In:** `prisma` + `@prisma/client` 7; `prisma.config.ts`; the Prisma 7 upgrade guide (generator, output, driver adapter); container image; keep migrations untouched.

**Out:** schema changes.

## Acceptance criteria

- [x] `npx prisma validate`, `migrate deploy` on a fresh database, the seed smoke test and `npm run check` pass.
- [x] The deepmerge-ts and effect entries are removed from `.github/audit-allowlist.json`. The allowlist is now empty and `audit:gate` reports 0 high/critical advisories.

## Tasks

- [x] T1 — ADR-0013 (Proposed, committed before the code) recording the adapter, generator and config decisions.
- [x] T2 — `prisma`, `@prisma/client`, `@prisma/adapter-pg` 7.10.1 + `pg`; generator `prisma-client` → `src/generated/prisma` (git-ignored; `postinstall` and `build` generate it); `prisma.config.ts`; `package.json#prisma` and the schema `url` removed.
- [x] T3 — `src/server/db.ts` uses `PrismaPg` (pool max `DATABASE_POOL_MAX`, default 10; 5 s connect timeout). 23 files import from `@/generated/prisma/client`. The seed reuses the shared client instead of opening a second pool.
- [x] T4 — `process.loadEnvFile` checked: it doesn't override shell or in-process variables. Seed and job runner load `.env` via `scripts/lib/load-env` (Prisma 7's client no longer does).
- [x] T5 — `npm run check` (84 tests, including payments row locks and idempotent submission), Turbopack build, fresh-DB `migrate deploy` + seed through the config (294 questions, 65 tests; dev DB untouched), 30-check runtime smoke.
- [x] T6 — Dockerfile: CLI in its own stage at the lockfile version with the app's overrides; built and ran the image against an empty DB (config loaded, migration applied, `/api/health` `db: ok`, `/` and `/series` 200).
- [x] T7 — DEPLOYMENT (TLS verification, `DATABASE_POOL_MAX`), README, AGENTS.md, `.env.example`; allowlist emptied; ADR-0013 accepted.

## Outcome (2026-12-02): surprises worth knowing

1. **`effect` was not fixed by Prisma 7.** `@prisma/config` 7.10.1 still pins `effect@3.20.0` (vulnerable ≤ 3.22.0), even though `npm audit` named `prisma@7.10.1` as the fix. `package.json` `overrides` now forces `effect@3.22.6`; validate, generate, migrate and seed were re-verified with it. Remove the override once `@prisma/config` ships a patched `effect`.
2. **The image would have failed at start-up.** The CLI stage had no OpenSSL, so Prisma downloaded `schema-engine-debian-openssl-1.1.x`; the bookworm runtime has OpenSSL 3.0.22. Installing `openssl` before the CLI fixed it (checked inside the image).
3. **Install scripts:** `allowScripts` pinned the Prisma 6 versions, so 7.x install scripts were blocked. Approved `@prisma/engines@7.10.1` (schema engine download) and `prisma@7.10.1` (preinstall; reviewed: a Node version check only).
4. **Test reset stalls** turned out to be TRUNCATE disk syncs, not Prisma; fixed separately in WI-016.

## Notes / risks / links

Operators: TLS to the database is now verified for `sslmode=require`; a private CA must be trusted via `NODE_EXTRA_CA_CERTS` (see DEPLOYMENT.md). Developers: after `npm run db:migrate`, run `npx prisma generate`; `migrate reset` no longer seeds.
