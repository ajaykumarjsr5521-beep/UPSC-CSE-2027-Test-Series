# SPEC-007: Mistake notebook

- Status: Implemented
- Owner: Maintainers
- Work items: WI-018
- ADRs: ADR-0005, ADR-0015
- Last updated: 2026-12-03

## Summary

A private notebook for each student that collects the Prelims questions they got wrong, skipped or bookmarked in submitted tests, and lets them retry those questions one at a time with immediate feedback. It turns past tests into targeted revision.

## Users and scenarios

- As a student, I want my mistakes from all tests in one place, so that I can revise without opening each result.
- As a student, I want to retry a question before seeing its answer, so that I know whether I have learnt it.
- As a student, I want to bookmark a question on a result page, so that I can revisit it even if I got it right.

## Scope

**In scope:** the notebook list and filters, bookmarking from results, retry with feedback, and mastered status.

**Out of scope (non-goals):** spaced-repetition scheduling, personal notes, quizzes from unseen questions, bookmarking during an exam, and Mains.

## Functional requirements

- FR-1: The notebook MUST contain each question that was incorrect or unanswered in the student's most recent submitted attempt that included it, plus every question they bookmarked. A question appears once, with its reasons (Incorrect, Skipped, Bookmarked).
- FR-2: TIMED and PRACTICE attempts both count, including attempts ended by tab switch or time-up. In-progress attempts MUST NOT count.
- FR-3: Only questions from the student's own submitted attempts may appear or be bookmarked. Any other question is treated as not found.
- FR-4: The text, choices, answer and explanation MUST come from the test version the student attempted (ADR-0005).
- FR-5: The correct answer and explanation MUST NOT be sent to the browser until the student answers the retry or chooses "Show answer". The server checks the answer.
- FR-6: One correct retry MUST mark the question Mastered and move it out of the default list. A wrong retry keeps it active, or makes a mastered question active again. "Show answer" does not change its status. The student can move a mastered question back.
- FR-7: If a mastered question is wrong or skipped in a later submitted attempt, it MUST become active again.
- FR-8: Retries MUST NOT change scores, ranks, leaderboards or analytics.
- FR-9: Students can filter by subject, topic, reason and status (Active, Mastered). The list is paginated, newest first.
- FR-10: Every student with a verified email can use the notebook, free or paid.
- FR-11: Questions MUST stay in the notebook after a refund or an expired enrolment, as result pages do.
- FR-12: A retry counts as a study activity for the streak, at most once a day.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | submitted attempts with correct, wrong and skipped answers | the student opens the notebook | only wrong and skipped questions appear, once each, with the right reason | `notebook.test.ts: "AC-1: …"` |
| AC-2 | an in-progress attempt | the student opens the notebook | none of its questions appear because of it | `notebook-sync.test.ts: "AC-2: …"` |
| AC-3 | another student's question, or one never attempted | the student bookmarks or retries it | it is rejected as not found | `notebook.test.ts: "AC-3: …"` |
| AC-4 | an active question | it is loaded for retry | the response has no answer key or explanation | `notebook.test.ts: "AC-4: …"`, `notebook-retry.test.tsx` |
| AC-5 | an active question | the student retries it correctly, then another wrongly | the first becomes Mastered, the second stays active, and both show the explanation | `notebook.test.ts: "AC-5: …"`, `notebook-retry.test.tsx` |
| AC-6 | a mastered question | it is wrong in a later submitted attempt | it is active again | `notebook-sync.test.ts: "AC-6: …"` |
| AC-7 | a question edited and republished after the attempt | the student opens it | the version they attempted is shown | `notebook.test.ts: "AC-7: …"` |
| AC-8 | existing scores, ranks and analytics | the student retries questions | none of them change | `notebook.test.ts: "AC-8: …"` |
| AC-9 | questions from several subjects, with different reasons and statuses | filters are applied | only matching questions are listed | `notebook.test.ts: "AC-9: …"` |
| AC-10 | a student with no active enrolment, and one with an unverified email | each opens the notebook and retries several questions | the first keeps their questions and gains one study activity that day; the second is refused | `notebook.test.ts: "AC-10: …"` |

## Non-functional requirements

- Security and privacy: students see only their own notebook; notebook data is deleted when an account deletion is processed.
- Abuse: retries are rate-limited like other attempt actions.
- Accessibility: WCAG 2.2 AA; results are conveyed by text as well as colour; usable by keyboard and at phone width.
- Performance: the first page loads in under 500 ms (p95) for a student with 100 submitted attempts.

## Open questions

None. The maintainer approved the proposed answers on 2026-12-03 (FR-10 to FR-12, and one correct retry in FR-6).

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-03 | Initial draft | Agent, for maintainer review |
| 2026-12-03 | Approved; open questions resolved as proposed (FR-6, FR-10 to FR-12, AC-10) | Maintainer |
| 2026-12-03 | Implemented. FR-6 clarified: a wrong retry of a mastered question makes it active again (not covered by the draft) | Agent, for maintainer review |
