# AGENTS.md — project memory for coding agents and contributors

UPSC CSE Prelims test-series platform. Next.js 16 (App Router, Turbopack) + PostgreSQL 16 + Prisma 7 (node-postgres adapter, ADR-0013), TypeScript strict.
This file holds **rules you cannot infer from the code**. Anything generic belongs in tooling (ESLint/Prettier/tsc), not here.

## How work happens here (spec-driven)

Follow [docs/process/WORKFLOW.md](docs/process/WORKFLOW.md). In short:

1. **Work item first.** Every non-trivial change starts from a work item in `docs/work-items/` (`WI-NNN`). Trivial = typo, comment, dependency patch bump, or a fix fully covered by an existing spec's acceptance criteria.
2. **Spec before code.** Behaviour changes need a spec in `docs/specs/SPEC-NNN-*/spec.md` with Given/When/Then acceptance criteria. Then `plan.md`, then `tasks.md`. Do not skip from spec straight to code.
3. **Decisions go in ADRs.** A choice that is costly to reverse, or that a future reader would ask "why?" about, gets an ADR in `docs/adr/`. Never edit an accepted ADR's decision — write a new one that supersedes it.
4. **Close the loop.** When done: tick acceptance criteria, update the spec status, add learnings to `docs/memory/lessons.md`, update the work item to `Done`.

## Precedence when sources conflict — the latest wins

1. The user's/maintainer's **most recent instruction**.
2. The **newest Accepted ADR** on the topic (older ones are `Superseded`).
3. The **current revision** of the relevant spec (see its `Revision history`).
4. This file and `docs/memory/`.
5. Existing code. Code that contradicts 1–3 is a bug *or* a stale spec: decide which, and fix the stale side in the same change.

When you change something that contradicts an older artifact, update or supersede the older artifact — never leave two live, contradictory sources. Details: [ADR-0012](docs/adr/0012-spec-driven-development-and-latest-wins-precedence.md).

## Non-negotiable domain rules

- **The server is the only security boundary.** Never send answer keys or explanations to the client before submission; use `toPublicQuestions()`. Never trust client-supplied scores, ranks, prices or payment status. (ADR-0005)
- **Scoring uses integer hundredths** (`scoreX100`, `marksPerCorrectX100`); **money is integer paise** (`pricePaise`, `amountPaise`). Never use floats for either. (ADR-0006)
- **Attempts score against the immutable `TestVersion` snapshot** they started on. Editing a test never changes a past attempt. Snapshot shape changes need a new `schema` version and keep the old reader. (ADR-0005)
- **Paid access is granted only in `applyProviderPayment`** after signature + authoritative provider fetch (or HMAC webhook) with matching order/amount/currency, under a row lock. (ADR-0007)
- **Every admin action checks a specific permission** via `assertCan`/`can` from `src/server/auth/permissions.ts`; sensitive actions write a redacted audit log entry.
- **Email is sent through the outbox** (`src/server/email/outbox.ts`) with a `dedupeKey`; never call the transport directly from a request. (ADR-0008)
- **Exam integrity is deterrence, not proctoring.** No camera, microphone, screen capture, clipboard reading or fingerprinting. (ADR-0010)
- **Idempotency everywhere money or attempts change state**: claim with a conditional `updateMany` (`where: { status: "IN_PROGRESS" }`) or `SELECT … FOR UPDATE`, never read-then-write.

## Where things live

- Domain logic: `src/server/services/*` (pages and actions stay thin). Pure functions: `src/server/tests/*` (scoring, ranking, streaks, snapshot).
- Dependencies point inward: `src/app` → `src/server/services` → pure logic / `src/server/db`. **Code in `src/app` or `src/components` must not import `prisma` from `@/server/db`** (ESLint enforces this; the only exception is `src/app/api/health/route.ts`). Add or extend a service, or a query in `src/server/queries/*` (simple admin existence checks: `admin-lookups.ts`). Type-only `@prisma/client` imports are fine.
- Tests that import `src/server/queries/*` need `vi.mock("server-only", () => ({}))` (see `tests/integration/layering-queries.test.ts`).
- Integration tests use real Postgres. Don't mock Prisma; fake only externals through their provider interfaces (the `sandbox` payment provider, `EMAIL_TRANSPORT=console`).
- Validation: Zod at every boundary (server actions, route handlers). **Import `z` from `@/lib/zod`, never from `"zod"`** (ESLint enforces it). That module installs the plain-language default messages that users see (SPEC-004 FR-9); `tests/unit/validation-contract.test.ts` pins them. Changing a message means updating those snapshots on purpose. Set a message on the schema when the default is vague for that field; CSV import shows schema messages too. Actions return `{ ok, message }` / `{ ok: false, error, fieldErrors }` (`src/lib/action.ts`).
- Errors: throw typed errors from `src/server/errors.ts`; route handlers map them via `src/server/http.ts`. Never leak internals.
- Env: read only through `src/server/env.ts`.

## Commands

- `npm run check` — typecheck + lint + format:check + tests. Must pass before a change is "done".
- `npm run docs:check` — validates ADR/spec/work-item structure and cross-links. Runs in CI.
- `npm run audit:gate` — fails on high/critical production advisories not in `.github/audit-allowlist.json`. Runs in CI (needs network). Never silence a finding without an entry that has a reason, a `WI-NNN` and an expiry date. Fix by upgrading when possible.
- Tests need Postgres: `docker compose up -d` (Postgres on :5433). `TEST_DATABASE_URL` defaults to `upsc_test`.
- Schema change: edit `prisma/schema.prisma` → `npm run db:migrate` (creates a migration) → `npx prisma generate` (Prisma 7 no longer does it for you) → commit the migration. Never edit an applied migration.
- Prisma types and enums: import from `@/generated/prisma/client` (generated, git-ignored), never `@prisma/client`. The only `PrismaClient` is `src/server/db.ts`. tsx entry scripts must `import "./lib/load-env"` (or `../scripts/lib/load-env`) first, because Prisma 7 doesn't load `.env`.

## Gotchas

See [docs/memory/lessons.md](docs/memory/lessons.md) — read it before touching attempts, payments or the exam client.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
