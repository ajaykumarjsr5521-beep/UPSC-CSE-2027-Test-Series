# WI-021: Fix the nested main element on "Page not found" and add a favicon

- Status: Proposed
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

- [ ] Given a signed-in user and an unknown question, test or series, when the page loads, then it has exactly one `main` element.
- [ ] Given any page, when it loads, then the browser logs no 404.

## Notes / risks / links

Found during the WI-018 browser check; it predates that work.
