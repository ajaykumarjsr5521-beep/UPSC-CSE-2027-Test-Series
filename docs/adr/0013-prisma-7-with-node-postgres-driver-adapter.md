# ADR-0013: Connect through Prisma 7's node-postgres driver adapter, with an in-repo generated client

- Status: Accepted
- Date: 2026-12-02
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0003, WI-013

## Context and problem statement

ADR-0003 chose PostgreSQL with Prisma as the only datastore; that decision stands. Prisma 6 pulls in `@prisma/config` dependencies with two high advisories (GHSA-ggr8-5vv4-36mx in `deepmerge-ts`, GHSA-7589-6fvf-x4pw in `effect`). Prisma 7 fixes the first. `@prisma/config` 7.10.1 still pins the vulnerable `effect@3.20.0`, so the second also needs an npm override (below). Prisma 7 changes how the application connects:

- A **driver adapter is required**. For PostgreSQL that is `@prisma/adapter-pg` on top of node-postgres (`pg`), replacing Prisma's Rust query engine.
- The client is generated **into the repository** (`output` is required), not into `node_modules/@prisma/client`.
- Connection settings (URL, migrations path, seed) move from `schema.prisma` and `package.json` to `prisma.config.ts`, and the CLI no longer loads `.env` by itself.

These change pool sizing, timeouts, TLS verification and the container image, so they need a recorded decision. How should the app connect and be configured on Prisma 7?

## Decision drivers

- Keep the transactional guarantees that payments and attempt submission rely on (interactive transactions, `SELECT … FOR UPDATE`).
- Production connections must stay secure and predictable: TLS verification, bounded pool, connect timeout.
- One configuration source for the CLI in dev, CI and the container, without leaking local `.env` values into test runs.
- A container image that still runs `migrate deploy` before start.

## Considered options

1. Prisma 7 with `@prisma/adapter-pg`, the `prisma-client` generator writing to `src/generated/prisma` (git-ignored, generated on install and build), and a dependency-free `prisma.config.ts`.
2. Prisma 7 keeping the deprecated `prisma-client-js` generator, to minimise import changes.
3. Stay on Prisma 6 and accept the advisories until a later date.
4. Jump to Prisma 8 (currently a release candidate).

## Decision outcome

Chosen option: **option 1**.

- `src/server/db.ts` creates `new PrismaClient({ adapter: new PrismaPg({ connectionString, max, connectionTimeoutMillis }) })`. The pool size comes from `DATABASE_POOL_MAX` (default 10). The connect timeout is 5 s, which matches Prisma 6's default; node-postgres has none.
- Generated types and enums are imported from `@/generated/prisma/client`. Client components import enums only as types (they are erased at build time), so no server code reaches the browser bundle.
- `prisma.config.ts` has no runtime imports, so the container CLI can load it. It loads `.env` with Node's `process.loadEnvFile` only when the file exists, and never overrides variables already set (so tests keep pointing at `upsc_test`).
- The container gets the Prisma CLI from a dedicated install stage pinned to the lockfile version, with the app's npm `overrides` applied and OpenSSL installed first (so Prisma downloads the OpenSSL 3 schema engine that matches the bookworm runtime).
- `package.json` `overrides` forces `@prisma/config`'s `effect` to 3.22.6 (patched) until Prisma ships it. Remove the override when `@prisma/config` depends on `effect` ≥ 3.22.1.

Option 2 adopts a generator that is already deprecated. Option 3 leaves known advisories open past their allowlist expiry (2027-01-31). Option 4 is not a stable release.

### Consequences

- Good: removes the remaining high advisories (one via the `effect` override); no native query-engine binary in the image.
- Bad: an npm override of a transitive dependency must be tracked and removed later (lessons.md).
- Good: pool size and connect timeout are explicit and documented.
- Bad: **TLS is stricter.** node-postgres verifies server certificates for `sslmode=require` (as `verify-full`). A managed database with a private CA needs that CA trusted (`NODE_EXTRA_CA_CERTS`, or `sslrootcert` in the URL). Documented in `docs/DEPLOYMENT.md`.
- Bad: the `?connection_limit=` URL parameter no longer sizes the pool; `DATABASE_POOL_MAX` does.
- Neutral: the generated client must exist before typecheck, tests or build (`postinstall` and `npm run build` run `prisma generate`).

### Confirmation

The payments and attempts integration suites (row locks, idempotent finalisation) pass on Prisma 7; `migrate deploy` and the seed run on a fresh database through `prisma.config.ts`; the production image builds, migrates and serves `/api/health`. All passed on 2026-12-02, so the status is Accepted. See WI-013 for the evidence.
