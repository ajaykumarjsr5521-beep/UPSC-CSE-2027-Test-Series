# WI-035: Dashboard "Next up" card and clearer results with a cut-off line

- Status: Done
- Type: Feature
- Priority: P2
- Specs: SPEC-002
- ADRs: —
- Created: 2026-12-05
- PR: —

## Problem / value

From the maintainer's UI review: the dashboard did not say what to do next unless a test was in progress, and a streak of 0 read as a failure. The result page listed every question at once, with no sense of how good the score was, and the bookmark toggle did not show its state clearly.

## Scope

**In:** one "Next up" card on the dashboard (resume, then the study plan's next test, then the next scheduled test, then a series with tests left, then free tests); "Start today" for a zero streak; result page with Score, Rank, Accuracy and Time tiles, an answer-split bar, a cut-off meter on full-length tests (CSAT 33% fixed; GS Paper I from an admin setting, hidden until set), question filters with counts (long tests open on the wrong answers), explanations for correct answers folded away, and a ☆/★ bookmark toggle with `aria-pressed`; admin setting "Result cut-off line".

**Out (non-goals):** official cut-offs per category, predicted ranks, cut-offs for sectional or topic tests.

## Acceptance criteria

- [x] SPEC-002 FR-9, AC-9: cut-off rules and exact gap (`cutoff-next-step.test.ts`, `settings-cutoffs.test.ts`).
- [x] The next step follows the priority above, skipping schedule entries with no linked test (`cutoff-next-step.test.ts`).
- [x] Checked at 390 px and 1280 px: dashboard card, result tiles, split bar, meter and filters, with no sideways scroll.

## Tasks

- [x] `src/lib/cutoff.ts`, `src/lib/next-step.ts`, `ScoreMeter`, dashboard and result page changes, admin setting and action, tests.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- The cut-off is labelled "A guide only": it is a previous year's reference, not a prediction. Scores stay in integer hundredths (ADR-0006).
- The admin must enter the GS Paper I value in Admin → Settings before the GS line appears.
