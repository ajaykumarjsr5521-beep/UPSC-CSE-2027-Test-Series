# WI-012: Upgrade Next.js 15 → 16 (fixes bundled postcss advisories)

- Status: Done
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: ADR-0002
- Created: 2026-12-02
- PR: —

## Problem / value

next@15 bundled postcss 8.4.31 with two high advisories (GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849). Exposure was low (postcss only processes our own CSS at build time), but the fix required next 16.

## Scope

**In:** `next`, `eslint-config-next` to 16; follow the official upgrade guide.

**Out:** adopting new Next features (Cache Components, React Compiler).

## Acceptance criteria

- [x] `npm run check` and `npm run build` pass; the smoke test of `/`, `/series/[slug]`, `/tests/[testId]`, the exam flow and checkout (sandbox) passes on `next dev`.
- [x] The postcss entries are removed from `.github/audit-allowlist.json`. The gate first reported them as stale, as designed.

## Outcome (2026-12-02)

- **Versions:** `next` and `eslint-config-next` 16.4.6; the bundled postcss is now 8.5.23, past both advisory ranges. `@eslint/eslintrc` was removed.
- **Upgrade-guide review** (<https://nextjs.org/docs/app/guides/upgrading/version-16>): route params were already async and awaited; there is no middleware, `next/image`, `revalidateTag`, AMP, runtime config or custom webpack config; `unstable_rethrow` still exists. Turbopack is now the default for `next build` and builds cleanly.
- **Lint:** `next lint` was removed, so `npm run lint` is now `eslint . --max-warnings=0`, and `eslint.config.mjs` uses `eslint-config-next`'s native flat configs instead of FlatCompat. The newly enabled react-hooks v7 rules found 6 issues:
  - `postcss.config.mjs`: anonymous default export, fixed.
  - `TimezoneInput.tsx`: setState in an effect. Replaced with `useSyncExternalStore` (same output: the server renders the default zone, the client renders the browser zone after hydration).
  - `ExamClient.tsx` (4): refs written during render and `Date.now()` in render. Exempted for that file only, with a comment, pending WI-015.
- **tsconfig:** Next 16 rewrites `tsconfig.json` on first run (`"jsx": "react-jsx"`, plus `.next/dev/types/**/*.ts` in `include`). Committed and Prettier-formatted so Next stops rewriting it.
- **Repo hygiene found on the way:** added `.gitattributes` (`* text=auto eol=lf`). A Windows checkout was producing CRLF files that failed `format:check` everywhere.
- **Verified:**
  - Typecheck, lint, format, docs and 84/84 tests.
  - A production build (Turbopack).
  - A runtime smoke test on `next dev` (30 checks): anonymous, student and admin pages; the student `/admin` redirect to `/dashboard?error=forbidden`; health; the sandbox simulate route (unknown or other user's order → 404, own → 200, no session → 401).
  - A practice attempt's exam page renders the palette, review and submit controls, and its state API returns 8 questions with no answer keys or explanations.
- **Flake observed once:** the first test run hit a 60 s lock wait in `resetDb`. It didn't reproduce on two reruns (see lessons).
- **ADR-0002 not superseded:** the decision (a single Next.js App Router deployable) is unchanged. Its "Next.js 15" wording records the version at decision time; README and AGENTS.md now say 16.
- **How it was done:** in a separate git worktree, because the local dev server held `node_modules/next` open and blocked the install.

## Notes / risks / links

Local `node_modules` in the main checkout still has next 15 until `npm ci` is run there (stop the dev server first).
