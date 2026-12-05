# Lessons and gotchas

Short, dated entries. Format: **area — lesson** (date). Then why it matters and what to do instead. Prune entries that stop being true.

## Attempts and exams

- **attempts — claim before you score** (2026-12-02). `finalizeAttempt` claims with `updateMany({ where: { id, status: "IN_PROGRESS" } })` and returns early when `count === 0`. Any new path that ends an attempt (an admin force-submit, a new job) must call `finalizeAttempt` rather than update the status itself, or concurrent submit, time-up and tab-switch events will double-score.
- **attempts — time taken is capped at the deadline** (2026-12-02). A late `finalize-attempts` run must not inflate `timeTakenSec`, because that would change `SCORE_THEN_TIME` rankings. Keep the `effectiveEnd` logic.
- **exam client — send pending answers with the termination event** (2026-12-02). On `visibilitychange`, the page may be frozen right after. The client sends unsaved answers inside the event request with `keepalive: true`, and the server saves them before finalising. Don't split this into two requests.
- **integrity — blur has a grace period on start** (2026-12-02). The integrity guard ignores `blur` for `blurGraceMs` (default 1500 ms) after mount, because browser prompts and focus shifts during load caused false terminations. Keep the grace period when refactoring `src/components/exam/integrity.ts`.
- **exam client — fullscreen needs a click, and Esc always wins** (2026-12-05). `requestFullscreen` only works inside a user gesture, so the exam shows a "Enter full screen" button rather than entering on load; a reload or resume shows it again. Students can always leave with Esc, and iPhone Safari has no page fullscreen at all, so the gate hides questions instead of terminating, and is skipped when unsupported or refused (SPEC-001 FR-11).

## Auth and sessions

- **auth — the cookie must be refreshed, not just the session row** (2026-12-05). `validateSessionToken` slides the DB expiry, but server components cannot set cookies, so the cookie's Max-Age used to lapse 30 days after login. `src/proxy.ts` now re-issues it on page GETs (ADR-0016). Keep it GET-only: a Set-Cookie from the proxy on a POST could overwrite a logout.

## Payments

- **payments — the sandbox is the test double, not a mock** (2026-12-02). Integration tests drive the real `applyProviderPayment` path through the HMAC-signed sandbox provider. Add new payment tests the same way. Don't stub `applyProviderPayment`.
- **payments — a later capture beats an earlier failure or cancellation** (2026-12-02). Providers can confirm capture after the user saw a failure or closed checkout. Never treat `FAILED` or `CANCELLED` as terminal for a verified capture (SPEC-003 FR-6).

## Dependencies

- **deps — a plain `npm audit` gate is unusable while majors are pending** (2026-12-02). Most fixes for high advisories here require major upgrades (zod 4, Next 16, Prisma 7). `npm run audit:gate` blocks new findings while time-boxed allowlist entries track known ones. When you fix an advisory, delete its entry in the same PR; the gate fails on stale entries.
- **deps — pin behaviour before a major upgrade** (2026-12-02). For zod 3 → 4, an inline-snapshot contract (field errors and parsed output of real schemas), committed before the upgrade, showed that only default wording changed and nothing else. Vitest writes inline snapshots unformatted; run Prettier on the test file before committing.
- **zod 4 — flat ESLint config replaces rule options** (2026-12-02). Two blocks that both set `no-restricted-imports` don't merge; the later one wins for overlapping files. Shared entries (like `ZOD_IMPORT`) must be repeated in each block.
- **deps — `@types/nodemailer` lags nodemailer** (2026-12-02). nodemailer 10 ships no types and `@types/nodemailer` is 8.x. It still matches our tiny API surface (`createTransport`, `sendMail`). If types break on a future bump, test SMTP for real against Mailpit before suppressing anything.

- **deps — `fixAvailable` in npm audit can be wrong** (2026-12-02). It named prisma@7.10.1 as the fix for `effect`, but `@prisma/config` 7.10.1 still pins the vulnerable `effect@3.20.0`. Re-run `audit:gate` after every upgrade. An npm `overrides` entry (`@prisma/config` → `effect@3.22.6`) fixed it; remove it once Prisma ships a patched `effect`. The Dockerfile's CLI stage copies `overrides` from package.json.
- **deps — `allowScripts` pins exact versions** (2026-12-02). A version bump of a package with install scripts (prisma, @prisma/engines, esbuild…) blocks its scripts until `package.json#allowScripts` is updated. Read the script before approving it.
- **deps — upgrade the Vite family together** (2026-12-04). Vitest, `@vitest/mocker`, `@vitejs/plugin-react` and `vite-tsconfig-paths` each peer-depend on a Vite range. Bumping one at a time gives ERESOLVE against the old tree. Bump them all, keep `vite` as a direct dev dependency, and drop the stale lock entries for that family before `npm install`. Never use `--force` or `--legacy-peer-deps`.
- **docker — install OpenSSL before the Prisma CLI** (2026-12-02). Prisma picks the schema-engine build by detecting libssl at install time. Without it you get the openssl-1.1.x engine, which can't run on bookworm. Check inside the image: `ls /opt/prisma-cli/node_modules/@prisma/engines`.

## Data and migrations

- **prisma — a RESTRICT key on a table that another table cascades to blocks the cascade** (2026-12-03). `StudentQuestion → TestVersion` RESTRICT made `DELETE FROM "Test"` fail, because Test cascades to TestVersion. Check the parent's own cascades before choosing RESTRICT (WI-018).
- **notebook — lock before writing `StudentQuestion`** (2026-12-03). Attempt finalising, retries and account deletion take `lockNotebook` so they can't deadlock. Single-row updates (bookmark, restore) don't need it.

- **prisma — never edit an applied migration** (2026-12-02). Create a new one with `npm run db:migrate`, then run `npx prisma generate` (Prisma 7 no longer does it, and `migrate reset` no longer seeds). CI applies migrations to a fresh database and runs the seed, so a broken migration fails CI.
- **seed — production seeding is different** (2026-12-02). With `NODE_ENV=production` the seed creates no demo users and requires `SEED_ADMIN_PASSWORD` (≥ 12 characters). Test seed changes in both modes.

## Logging

- **logs — Next.js prints uncaught errors before our scrubber sees them** (2026-12-03). `onRequestError` adds a scrubbed JSON line but doesn't replace Next's own output. Keep secrets out of `Error` messages at the source (ADR-0014).
- **prisma — `errorFormat: "minimal"` does not hide query arguments** (2026-12-03). It is already the production default and only drops the code location; `PrismaClientValidationError` still prints the whole query. `src/server/log.ts` strips it, and Prisma's own `log` is off in production. Log through `logEvent`/`logUnexpected`, not `console`.

## UI and layout

- **tests — headless browsers have no keyboard focus** (2026-12-05). CDP `Input.dispatchKeyEvent` does nothing when `document.hasFocus()` is false (headless Edge/Chrome), so the exam shortcuts looked broken in automation. Dispatch `new KeyboardEvent("keydown", …)` on `window` instead, and remember headless also reports `webkitFullscreenEnabled`.
- **ui — phone overflow comes from grids and sr-only labels** (2026-12-05). A grid with no base `grid-cols-*` sizes its one column to the widest child, and `.sr-only` spans (absolutely positioned) escape an unpositioned `overflow-x-auto` box. Both made pages scroll sideways at 390 px. `globals.css` now sets `min-width: 0` on grid children and `position: relative` on scroll boxes. Check `document.documentElement.scrollWidth` at 390 px after layout changes.

## Tooling and docs

- **tests — `server-only` throws under Vitest** (2026-12-02). Modules in `src/server/queries/*` import `server-only`. Tests that import them must start with `vi.mock("server-only", () => ({}))`. Don't remove the `server-only` import to make a test pass.
- **smoke testing — the sandbox route is dead in production builds** (2026-12-02). `next start` sets `NODE_ENV=production`, so `/api/payments/sandbox/simulate` fails closed, by design (SPEC-003 FR-9). Test payment flows on `next dev`.
- **smoke testing — don't disturb a running dev server** (2026-12-02). To test without touching someone's `.next`, copy the repo (excluding `node_modules`, `.next` and `.git`) to a scratch folder, junction `node_modules` into it, and run on another port. On Windows, stopping the shell doesn't stop the `next` child process; kill it by PID.
- **dev server — restart it after `prisma generate`** (2026-12-04). A running `next dev` keeps the Prisma client it loaded, so a new column reads as `undefined` and the page renders as if it were empty, with no error (WI-028). Restart `npm run dev` after a schema change.
- **dev server — "Jest worker encountered 2 child process exceptions"** (2026-12-02). This error on dynamic routes is a crashed Next dev compile worker, not an app bug (untouched pages failed the same way). Restart `npm run dev`.

- **docs — Prettier ignores `*.md`** (2026-12-02). `format:check` won't catch Markdown problems; `npm run docs:check` validates ADR, spec and work-item structure instead.
- **windows — line endings are pinned by `.gitattributes`** (2026-12-02, supersedes the earlier "CRLF warnings are expected" note). With `core.autocrlf=true`, a Windows checkout used to turn every file into CRLF, and `format:check` then failed on all 188 files. `.gitattributes` (`* text=auto eol=lf`) now forces LF on checkout on every OS. Don't remove it, and don't mass-reformat line endings in a feature PR.
- **tests — `resetDb` timeouts were disk I/O, not locks** (2026-12-02, corrects an earlier "lock" guess). `TRUNCATE` fsyncs every table file (`IO:DataFileImmediateSync`) and stalled past 60 s on Docker Desktop. `resetDb` now DELETEs in FK order (WI-016). Diagnose such stalls with a `pg_stat_activity` sampler; check `wait_event`, not just `state`. A silent fallback hid that the fast path wasn't running, so make fallbacks loud.
- **next 16 — `next lint` is gone; lint is `eslint .`** (2026-12-02). That also lints root config files (`*.mjs`). `eslint-config-next` 16 ships native flat configs plus react-hooks v7 (React Compiler) rules; `ExamClient.tsx` is exempt from `react-hooks/refs` and `react-hooks/purity` until WI-015.
- **next 16 — dev and build share a lockfile** (2026-12-02). `next dev` writes to `.next/dev`, and a lockfile blocks a concurrent `next build` in the same folder. Upgrading `next` while a dev server runs fails on Windows (locked files in `node_modules/next`); use a separate worktree, or stop the server first.
- **process — parallel agent sessions can collide** (2026-12-02). Two sessions wrote overlapping process docs on the same day. Before writing shared files (`AGENTS.md`, `docs/adr`, `docs/specs`), check them on disk and coordinate. Resolve conflicts with latest-wins ([ADR-0012](../adr/0012-spec-driven-development-and-latest-wins-precedence.md)).
