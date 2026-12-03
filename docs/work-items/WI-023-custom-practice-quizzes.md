# WI-023: Let students build practice quizzes by subject, topic and difficulty

- Status: Proposed
- Type: Feature
- Priority: P1
- Specs: SPEC-008
- ADRs: ADR-0005
- Created: 2026-12-04
- PR: —

## Problem / value

Students can practise only whole tests that an admin assembled. Someone weak in Polity, or short on time, can't ask for "20 Polity questions I haven't seen". Custom quizzes make the question bank useful between mocks and focus practice where each student is weakest.

## Scope

**In:** what SPEC-008 describes. Build a quiz from a paper, subjects or topics, difficulty and size. Prefer unseen questions. Answer, submit, and see a score with explanations. Keep a history of past quizzes.

**Out (non-goals):** timed quizzes; adding quiz mistakes to the mistake notebook; recommending topics automatically; sharing quizzes; Mains.

## Acceptance criteria

- [ ] SPEC-008 AC-1 to AC-10.

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked · [x] risks noted · [ ] open questions resolved (SPEC-008)

## Notes / risks / links

The maintainer confirmed on 2026-12-04 that practice may use questions the student has not seen.

Main risks:

- **Paid content leaking to students who haven't paid.** Every seeded question belongs to at least one test, and the same questions are reused across free and paid tests.
- **Questions from scheduled mocks appearing early.** 187 of the 294 seeded questions belong to a test scheduled for later.
- **Answer keys reaching the browser before submission (ADR-0005).**

SPEC-008's pool rules (FR-2, FR-3) address these risks.
