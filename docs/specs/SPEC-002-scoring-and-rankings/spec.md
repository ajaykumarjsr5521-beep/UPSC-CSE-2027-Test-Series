# SPEC-002: Scoring and rankings

- Status: Implemented
- Owner: Maintainers
- Work items: WI-000, WI-035
- ADRs: ADR-0005, ADR-0006
- Last updated: 2026-12-05

## Summary

Submitted attempts are scored on the server with UPSC-style negative marking against the attempt's frozen test version. Per-topic statistics feed analytics. Leaderboards rank the first TIMED attempt per student under a configurable ranking rule and tie policy, showing names only for students who opt in.

## Scope

**In scope:** marking, per-topic aggregation, accuracy, time taken, rankability, ranking rules, tie handling, privacy of names, enabling and disabling leaderboards.

**Out of scope:** how attempts are finalised (SPEC-001), and analytics UI layout.

## Functional requirements

- FR-1: Correct answers MUST earn `marksPerCorrect`, wrong answers MUST lose `negativeMarks`, and unanswered questions MUST score 0, all computed exactly in hundredths.
- FR-2: A selected choice that doesn't belong to its question MUST count as unanswered. Answers for unknown questions MUST be ignored.
- FR-3: Accuracy MUST be correct ÷ attempted, as a percentage with 2 decimals.
- FR-4: Time taken MUST be capped at the deadline.
- FR-5: Only a student's **first TIMED** attempt on a test is rankable. Re-attempts and practice attempts MUST NOT affect rankings.
- FR-6: Ranking rules: `SCORE_ONLY`, `SCORE_THEN_TIME` (less time ranks higher) and `SCORE_THEN_ACCURACY` (higher accuracy ranks higher). Tie handling: `STANDARD` (1, 2, 2, 4) or `DENSE` (1, 2, 2, 3).
- FR-7: Leaderboards MUST show a student's name only if they opted in, and MUST be switchable off.
- FR-8: Client-supplied scores or ranks MUST be ignored entirely.
- FR-9: A full-length test's result MAY show a cut-off line, for guidance only. CSAT MUST use the fixed 33% qualifying mark. GS Paper I MUST use the admin-set reference cut-off (out of 200), scaled to the test's maximum in hundredths, and MUST be hidden until it is set. Sectional, topic and practice tests MUST NOT show one.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | GS marking (+2 / −0.66) | an attempt has correct, wrong and blank answers | the score is exact | `scoring.test.ts: "awards +2 for correct, −0.66 for wrong and 0 for unanswered"` |
| AC-2 | many wrong answers | the attempt is scored | there is no floating-point drift | `scoring.test.ts: "is exact for many wrong answers…"` |
| AC-3 | CSAT marking (+2.5 / −0.83) | the attempt is scored | the score is exact | `scoring.test.ts: "supports CSAT marking (+2.5 / −0.83)"` |
| AC-4 | a choice from another question, or an unknown question | the attempt is scored | it counts as unanswered or is ignored, and topic stats aggregate correctly | `scoring.test.ts: "treats choices that do not belong…"`, `"ignores answers for unknown questions…"` |
| AC-5 | tied entries | ranks are assigned under STANDARD or DENSE | ranks are 1, 2, 2, 2, 5 or 1, 2, 2, 2, 3 respectively | `ranking-streaks.test.ts: "SCORE_ONLY with STANDARD ties…"`, `"…DENSE ties…"` |
| AC-6 | equal scores | `SCORE_THEN_TIME` or `SCORE_THEN_ACCURACY` applies | the tie is broken by less time or higher accuracy | `ranking-streaks.test.ts: "SCORE_THEN_TIME breaks ties…"`, `"SCORE_THEN_ACCURACY breaks ties…"` |
| AC-7 | a student's re-attempt, a practice attempt or tampered client data | the leaderboard is computed | only the first TIMED, server-scored attempt counts | `attempts.test.ts: "only the first timed attempt is rankable"`, `rankings-content.test.ts: "re-attempts and practice attempts do not affect rankings…"` |
| AC-8 | a student who hasn't opted in, or leaderboards disabled | the leaderboard is viewed | the name is hidden, or the board is unavailable | `ranking-streaks.test.ts: "publicName respects privacy opt-in"`, `rankings-content.test.ts: "can be disabled"` |
| AC-9 | a full-length CSAT or GS test, and an admin-set GS reference cut-off or none | the result is shown | CSAT shows 33% of the maximum; GS shows the reference scaled to the maximum, or nothing while unset; other formats show nothing; the gap is exact in hundredths | `cutoff-next-step.test.ts: "shows CSAT's fixed 33% qualifying mark…"`, `"hides the GS line until an admin sets it…"`, `"reports the gap in hundredths…"`, `settings-cutoffs.test.ts` |

## Non-functional requirements

- Determinism: scoring is a pure function (`src/server/tests/scoring.ts`); the same snapshot and answers always give the same result.
- Extensibility: new question types add a scoring strategy, with a new snapshot `schema` (see `docs/EXTENDING.md`).

## Open questions

None.

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-02 | Baseline spec written from existing code and tests | Maintainers |
| 2026-12-05 | FR-9, AC-9: guidance cut-off line on full-length results (WI-035) | Maintainers |
