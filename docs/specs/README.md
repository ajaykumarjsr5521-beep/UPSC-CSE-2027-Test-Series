# Specifications

Specs describe **what** the system must do and how we know it works. They are the source of truth for behaviour: code that disagrees with an `Approved` or `Implemented` spec is a bug, unless the spec is stale. In that case, revise the spec in the same PR ([ADR-0012](../adr/0012-spec-driven-development-and-latest-wins-precedence.md)).

Each spec is a folder `SPEC-NNN-slug/` containing `spec.md` (what), and for new work `plan.md` (how) and `tasks.md` (steps). Templates: [_template/](_template/). Process: [WORKFLOW.md](../process/WORKFLOW.md).

| Spec | Area | Status |
| --- | --- | --- |
| [SPEC-001](SPEC-001-exam-attempts/spec.md) | Exam attempts: access, autosave, submission, tab-switch termination | Implemented |
| [SPEC-002](SPEC-002-scoring-and-rankings/spec.md) | Scoring with negative marking, and leaderboards | Implemented |
| [SPEC-003](SPEC-003-payments-and-enrollment/spec.md) | Paid enrollment, payment verification, refunds | Implemented |
| [SPEC-004](SPEC-004-accounts-and-sessions/spec.md) | Registration, login, sessions, verification, reset, roles, deletion | Implemented |
| [SPEC-005](SPEC-005-admin-content-workflow/spec.md) | Admin content workflow: questions, review, versioned publishing, CSV | Draft |
| [SPEC-006](SPEC-006-study-plan-and-reminders/spec.md) | Study plan timeline, topic progress, auto-subscription, test reminders | Implemented |
| [SPEC-007](SPEC-007-mistake-notebook/spec.md) | Mistake notebook: wrong, skipped and bookmarked questions, retry | Implemented |
| [SPEC-008](SPEC-008-custom-practice/spec.md) | Custom practice quizzes: unseen questions by subject, topic and difficulty | Draft |

SPEC-001 to SPEC-006 are **baseline specs**: they were written after the code to capture its behaviour as the reference for future change, so they have no `plan.md` or `tasks.md`. Areas without a spec yet (analytics and streaks, support, notifications) get one the next time they change.
