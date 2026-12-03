# WI-021: Fix the nested main element on "Page not found" and add a favicon

- Status: Done
- Type: Bug
- Priority: P3
- Specs: —
- ADRs: —
- Created: 2026-12-03
- PR: —

## Problem / value

When a page under `src/app/(site)` calls `notFound()`, the site layout's `<main id="main">` contains a second `<main id="main">` from `src/app/not-found.tsx`. Duplicate landmarks and IDs confuse screen readers. Browsers also log a 404, which is probably `/favicon.ico`, because the repo has no icon.

## Scope

**In:** one `<main>` on every not-found page, and an app icon.

**Out (non-goals):** redesigning the page.

## Acceptance criteria

- [x] Given a signed-in user and an unknown question, test or series, when the page loads, then it has exactly one `main` element.
- [x] Given any page, when it loads, then the browser logs no 404.

## Notes / risks / links

Found during the WI-018 browser check; it predates that work.

Fix: the "Page not found" text is now `NotFoundMessage`, which renders no landmark. The root `not-found.tsx`, used for unknown URLs with only the root layout, wraps it in `<main id="main">`. The new `(site)/not-found.tsx` renders it bare, inside the site layout's `main`. The new `(exam)/not-found.tsx` wraps it in a `main` without an ID, because the exam layout's wrapper already has `id="main"`. `src/app/icon.svg` adds a `<link rel="icon">`. `tests/unit/not-found-landmarks.test.tsx` fails if a layout that sets `id="main"` has no not-found page of its own.

Verified on 2026-12-04 in Edge against a production build. The home page, the dashboard, unknown URLs (signed in and out), and unknown notebook questions, series, tests and attempts each have exactly one `main` and one `#main`. No request returned 404, and the console logged no errors.

Seen but out of scope: `notFound()` inside `(site)` returns HTTP 200 with `<meta name="robots" content="noindex">`, because `(site)/loading.tsx` starts streaming before the page decides. This is how Next.js behaves and predates this change.
