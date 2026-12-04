# SPEC-008: Custom practice quizzes

- Status: Draft
- Owner: Maintainers
- Work items: WI-023
- ADRs: ADR-0005, ADR-0006
- Last updated: 2026-12-04

## Summary

A student builds a short, untimed Prelims quiz by choosing a paper, subjects or topics, a difficulty and a size. The quiz draws on questions they haven't seen before, from tests they already have access to. They answer at their own pace and submit, then see a score using Prelims marking and the explanations. Quizzes are private practice: they never affect ranks, leaderboards or analytics.

## Users and scenarios

- As a student weak in one subject, I want 20 questions from that subject that I haven't seen, so that I practise where it matters.
- As a student with ten spare minutes, I want a quick 10-question quiz on one topic, with answers explained at the end.
- As a student, I want to look back at my past quizzes and their scores, so that I can see whether a subject is improving.

## Scope

**In scope:** building a quiz, answering and resuming it, submitting it, the result and review page, and quiz history.

**Out of scope (non-goals):** a timer; adding quiz mistakes to the mistake notebook (a later work item); automatic topic recommendations; sharing quizzes; bookmarking from quizzes; Mains.

## Functional requirements

- FR-1: A student MUST be able to build a quiz by choosing one paper (GS Paper I or CSAT). They then choose one or more subjects of that paper, optionally narrowed to topics. Difficulty is Any, Easy, Medium or Hard. Size is 10, 20, 30 or 50 questions.
- FR-2: A question is eligible only if it is published and appears in at least one test the student can open now. That means a free test, or a test in a series the student has an active enrolment for, published and inside its availability window.
- FR-3: A question MUST NOT be eligible while any test containing it is not yet live (draft, in review, or scheduled for later). This keeps questions from upcoming mocks out of practice.
- FR-4: By default a quiz MUST contain only unseen questions. A question is seen if it was in one of the student's submitted test attempts or an earlier quiz. If the student ticks "Include questions I've seen", seen questions fill whatever the unseen ones cannot.
- FR-5: Before creating the quiz, the form MUST show how many eligible questions match. If fewer match than the size chosen, the quiz MUST be created with all of them, and the student MUST be told. If none match, no quiz is created, and the student is told why.
- FR-6: Questions MUST be picked at random from the eligible set, so two quizzes with the same choices usually differ. Choices are shown in their stored order.
- FR-7: A quiz MUST freeze the text, choices, answer and explanation of each question when it is created. Later edits to the question bank do not change it (ADR-0005).
- FR-8: Answers MUST be saved as the student goes, so the quiz can be resumed on any device. A student has at most one unsubmitted quiz: they resume it or discard it before starting another.
- FR-9: The correct answers and explanations MUST NOT be sent to the browser until the quiz is submitted. The server scores it.
- FR-10: The score MUST use the paper's Prelims marking from its full-length exam pattern: GS Paper I +2 and −0.66, CSAT +2.5 and −0.83, unanswered 0. Marks are stored in integer hundredths (ADR-0006). The result shows the score, correct, wrong and unanswered counts, accuracy, and every question with the student's answer, the correct answer and the explanation.
- FR-11: Quizzes MUST NOT change scores, ranks, leaderboards, analytics or the mistake notebook. Submitting a quiz counts as a study activity for the streak, at most once a day.
- FR-12: Students MUST see their past quizzes, newest first, with paper, subjects, size, score and date. They can reopen any result. Results stay visible after a refund or an expired enrolment, as test results do.
- FR-13: Every student with a verified email can use custom practice, free or paid. The size of their pool follows FR-2.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | a bank with questions across subjects, topics and difficulties | a student builds a quiz with filters | every question matches the paper, subject or topic, and difficulty, and the size is respected | `practice.test.ts: "AC-1: …"` |
| AC-2 | questions only in a paid test, and a student without that enrolment | they build a quiz | none of those questions appear; with the enrolment, they can | `practice.test.ts: "AC-2: …"` |
| AC-3 | a question that is in a live test and also in a test scheduled for later | any student builds a quiz | that question never appears | `practice.test.ts: "AC-3: …"` |
| AC-4 | questions from the student's submitted attempts and an earlier quiz | they build a quiz without "include seen" | none of those questions appear; with it ticked, they fill any shortfall | `practice.test.ts: "AC-4: …"` |
| AC-5 | fewer eligible questions than the size chosen, and then none at all | the student builds a quiz | the first quiz has all the eligible questions plus a notice; the second is refused with a reason | `practice.test.ts: "AC-5: …"` |
| AC-6 | an unsubmitted quiz | it is loaded, or its answers are saved | no response contains an answer key or explanation; reopening shows the saved answers | `practice.test.ts: "AC-6: …"`, `practice-quiz.test.tsx` |
| AC-7 | a quiz with correct, wrong and unanswered questions on each paper | it is submitted | the score uses that paper's marking in hundredths, and the review shows answers and explanations | `practice.test.ts: "AC-7: …"` |
| AC-8 | a question edited and republished after a quiz was created | the student opens the quiz or its result | the frozen version is shown and scored | `practice.test.ts: "AC-8: …"` |
| AC-9 | existing scores, ranks, analytics and notebook entries | the student submits quizzes | none of them change, and the student gains one study activity that day | `practice.test.ts: "AC-9: …"` |
| AC-10 | an unverified student, another student's quiz, and an unsubmitted quiz | each tries to build a quiz, open the other's quiz, or start a second quiz | each is refused (the other student's quiz is treated as not found) | `practice.test.ts: "AC-10: …"` |

## Non-functional requirements

- Security and privacy: students see only their own quizzes; quizzes are deleted when an account deletion is processed.
- Abuse: building quizzes and saving answers are rate-limited, so the bank can't be scraped by building quizzes in a loop.
- Accessibility: WCAG 2.2 AA; results are conveyed by text as well as colour; usable by keyboard and at phone width.
- Performance: building a 50-question quiz takes under 1 s (p95) with a bank of 10,000 questions.

## Open questions

Each has a proposed answer. The spec can be approved once the maintainer accepts or changes them.

1. **Paid content (FR-2).** Should a free student practise only questions from tests they can open? Proposed: **yes**. A question shared between a free test and a paid test is already visible to free students, so it stays eligible for them.
2. **Upcoming mocks (FR-3).** Should questions from tests not yet live stay out of practice? Proposed: **yes**, until the test goes live.
3. **Rankings.** A student could practise questions from a live test before making their first ranked attempt at it. This already happens today through reused questions on result pages. Proposed: **allow it**. Practice is untimed and unranked, and excluding these questions would empty the pool, because every question belongs to some test.
4. **Mistake notebook.** Should wrong or skipped quiz answers go into the notebook? Proposed: **not in this version** (FR-11). The notebook is built on test snapshots, so this needs its own data-model change, and it would become a follow-up work item.
5. **Who can use it (FR-13).** Proposed: **every verified student, free or paid**, with the pool limited by access.

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-04 | Initial draft | Agent, for maintainer review |
