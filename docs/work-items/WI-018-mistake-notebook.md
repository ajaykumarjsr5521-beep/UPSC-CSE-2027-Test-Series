# WI-018: Let students retry the questions they got wrong, skipped or bookmarked

- Status: In progress
- Type: Feature
- Priority: P1
- Specs: SPEC-007
- ADRs: ADR-0005, ADR-0015
- Created: 2026-12-03
- PR: —

## Problem / value

Students can review mistakes only one result page at a time, and can't practise them again without repeating the whole test. A notebook turns every test into revision material and gives students a reason to return between mocks.

## Scope

**In:** what SPEC-007 describes.

**Out (non-goals):** spaced-repetition scheduling, personal notes, custom quizzes from unseen questions, Mains.

## Acceptance criteria

- [ ] SPEC-007 AC-1 to AC-10.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked · [x] risks noted · [x] open questions resolved (SPEC-007)

## Notes / risks / links

Main risk: revealing answer keys. The notebook may only contain questions from the student's own submitted attempts (ADR-0005).

**Submit time, 100 questions with 85 answered** (local Postgres, 48 submits by 4 students, run twice): before, median 103–105 ms and p95 143–148 ms; after, median 133–135 ms and p95 185–194 ms.

**Notebook list time** (service calls for one page plus filter options, local Postgres; 100 attempts over 20 tests, 2,000 questions, pages mixing many tests): median 19 ms, p95 28 ms. The target is 500 ms.
