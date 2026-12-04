# WI-027: Course-style layout for the test series catalogue

- Status: Done
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-04
- PR: —

## Problem / value

The `/series` page was a flat grid of series cards. It did not show what the whole programme holds, what is free, or when tests release. The maintainer approved a course-style design (hero, tabs, unit cards, progress card) in the app's light theme.

## Scope

**In:** `/series` redesign: hero with facts and CTAs; tabs (Tests, Schedule, My progress, Exam pattern) held in `?tab=`; series grouped into unit cards (`src/lib/catalog-units.ts`); a unit detail panel listing tests (`?unit=`), with subject-wise series grouped by subject; release schedule; exam pattern table; sticky progress card. `listCatalog` now returns each series' tests (titles, counts, free/live flags only, never question content); new `countAttemptedTests` and `listExamPatterns` in the catalogue service.

**Out (non-goals):** the existing search and filters stay as they are; series detail, checkout and access rules are unchanged. No change to behaviour, so no spec.

## Acceptance criteria

- [x] Units appear as cards in a fixed order, with test count, free tests, next release or opening date, and price.
- [x] "View tests" opens the unit's tests; Start appears only for tests the user can take now, others show Locked, Releases or Opens.
- [x] Tabs and the open unit are links that keep the active filters; the page needs no client JavaScript.
- [x] No question text, answers or explanations are sent to the page.
- [x] Unit grouping and stats are unit-tested (`tests/unit/catalog-units.test.ts`).

## Tasks

- [x] Pure grouping and stats, service changes, components, page, tests.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- Start links still go to `/tests/[id]`, which checks access on the server; the catalogue's flags only decide what is shown.
