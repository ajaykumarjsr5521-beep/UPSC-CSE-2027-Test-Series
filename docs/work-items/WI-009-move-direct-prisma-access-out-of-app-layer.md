# WI-009: Move direct Prisma access out of `src/app` and enforce layering with ESLint

- Status: Done
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: ADR-0002
- Created: 2026-12-02
- PR: —

## Problem / value

The layering principle (PRINCIPLES.md §11) says pages, actions and route handlers call services and never touch the database. Ten files import `prisma` from `@/server/db` directly, so authorization and validation can be skipped or duplicated, and agents copy the pattern.

Files (as of 2026-12-02): `src/app/(site)/layout.tsx`, `src/app/(site)/page.tsx`, `src/app/(site)/tests/[testId]/page.tsx`, `src/app/admin/announcements/actions.ts`, `src/app/admin/leaderboards/actions.ts`, `src/app/admin/orders/actions.ts`, `src/app/admin/schedules/actions.ts`, `src/app/admin/support/actions.ts`, `src/app/admin/users/actions.ts`, `src/app/api/payments/sandbox/simulate/route.ts`. `src/app/api/health/route.ts` is an allowed exception (a DB ping).

## Scope

**In:** move each query or mutation into `src/server/services/*` or `src/server/queries/*`, keeping its permission check; add an ESLint `no-restricted-imports` rule banning value imports of `@/server/db` in `src/app/**` and `src/components/**` (allowing type imports and the health route).

**Out:** behaviour changes. This is a pure refactor: all existing tests must pass unchanged.

## Acceptance criteria

- [x] Given a value import of `@/server/db` in `src/app` or `src/components` (other than the health route), when `npm run lint` runs, then it fails. (Verified with a probe file: 2 `no-restricted-imports` errors.)
- [x] `npm run check` passes with no test changes other than additions.

## Tasks

- [x] ~~Add the ESLint rule with an allowlist~~. Changed approach: all 10 files were small (existence checks and counts), so they were refactored in one change and no allowlist was needed.
- [x] Refactor: new `src/server/queries/admin-lookups.ts` (`entityExists`, `getOrderAmountPaise`, `getUserStatus`); new student-page queries in `src/server/queries/student-pages.ts` (`countUnreadNotifications`, `countPublishedTests`, `getTestInstructions`, `getStudentTestAttempts`); the sandbox simulate route reuses `getOrderForUser`. Each replacement keeps the same Prisma query and the same error messages.
- [x] ESLint rule added in `eslint.config.mjs` (health route exempt).
- [x] `AGENTS.md` and PRINCIPLES.md §11 updated: the rule now holds everywhere and is enforced.
- [x] Tests: `tests/integration/layering-queries.test.ts` (4 tests) covers every new query function.

## Outcome and verification (2026-12-02)

- `npm run check` green (typecheck, lint, format, docs:check, all tests).
- Smoke-tested a production build of the changed pages from a scratch copy of the repo: `/`, `/series/[slug]`, and `/tests/[testId]` anonymously and as the demo student (unread badge count, both "first timed attempt" branches, the not-found page).
- Sandbox simulate route (dev server, scratch copy): unknown order → 404, another user's order → 404, own order → 200, no session → 401; no order, payment or enrollment rows changed.
- The admin server actions were not driven through the UI; their lookups are covered by the integration tests above and by typecheck.

## Notes / risks / links

Refactor kept separate from behaviour changes (PRINCIPLES.md §17).
