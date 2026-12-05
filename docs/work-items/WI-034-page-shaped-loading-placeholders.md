# WI-034: Page-shaped loading placeholders, including the exam screen

- Status: Done
- Type: Feature
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-05
- PR: —

## Problem / value

From the maintainer's UI review: on the free tier, the first database query after Neon has been idle can take a second or two. The exam screen had no `loading.tsx` at all, so students saw a blank page while their test loaded. Other pages fell back to one generic grey block.

The review also suggested a keep-awake ping. That already exists: cron-job.org calls `/api/health/live` every 10 minutes (docs/DEPLOYMENT.md, WI-029). Measured on 2026-12-05: 0.5 s for the ping and 0.3–0.8 s to first byte for pages, so no change was needed.

## Scope

**In:** `src/components/Skeletons.tsx` with exam, test-page, result and catalogue placeholders; `loading.tsx` for `/attempts/[id]`, `/tests/[id]`, `/results/[id]`, `/series` and `/series/[slug]`; pulse only under `motion-safe` (also in the existing skeletons).

**Out (non-goals):** keeping Neon awake (it would use up the free compute hours; see DEPLOYMENT.md); caching or query changes.

## Acceptance criteria

- [x] Each placeholder has one `role="status"` with a spoken label and `aria-busy`, and does not pulse when the user prefers reduced motion (`skeletons.test.tsx`).
- [x] Checked at 390 px and 1280 px: the placeholders match the page shapes, with no sideways scroll.

## Tasks

- [x] Skeletons, five `loading.tsx` files, unit test.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- UI only; no data or behaviour changes. The exam timer runs on the server, so a slow load never costs the student time beyond what the server already counts.
