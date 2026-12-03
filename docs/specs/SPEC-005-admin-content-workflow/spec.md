# SPEC-005: Admin content workflow (questions, tests, publishing, CSV)

- Status: Draft
- Owner: Maintainers
- Work items: WI-008
- ADRs: ADR-0005
- Last updated: 2026-12-02

## Summary

Staff author questions and assemble them into tests. Questions pass through a review state before they are usable. Publishing a test freezes an immutable, versioned snapshot (ADR-0005) that new attempts bind to, so edits never change past results. Questions can be bulk-imported and exported as CSV, with all-or-nothing validation. This spec captures the behaviour as built on 2026-12-02. It stays **Draft** because one product rule (separation of duties) is unresolved; see Open questions.

## Users and scenarios

- As an editor, I want to write and revise questions without disturbing tests students are taking, so that I can fix mistakes safely.
- As a reviewer, I want questions approved before they can appear in a published test, so that wrong answer keys don't reach students.
- As a content lead, I want to bulk-load a question bank from a spreadsheet and get a row-level error report, so that a bad row never leaves a half-imported bank.

## Scope

**In scope:** question create/edit/revisions, question review transitions, test assembly, test transitions (submit, reject, publish, schedule, unpublish, archive, restore), versioned snapshots, admin preview, CSV import/export.

**Out of scope:** scoring (SPEC-002), attempt behaviour (SPEC-001), series pricing and products (SPEC-003), exam patterns (settings).

## Functional requirements

- FR-1: Content actions MUST check permissions: `content.edit` to create and edit questions and tests and to submit them for review; `content.review` to approve or reject questions and reject tests; `content.publish` to publish, schedule, unpublish, archive and restore. Today EDITOR and ADMIN hold all three, SUPPORT none.
- FR-2: Question states are `DRAFT → IN_REVIEW → PUBLISHED`, with `reject` (IN_REVIEW → DRAFT), `archive` (any non-archived → ARCHIVED) and `restore` (ARCHIVED → DRAFT). Transitions are conditional updates, so an invalid or concurrent transition returns `CONFLICT`.
- FR-3: Editing a question MUST save the previous content as a `QuestionRevision`, increment its version, and return a PUBLISHED question to DRAFT for re-review. Archived questions cannot be edited.
- FR-4: A question's topic MUST belong to its subject; it needs 2–6 choices with exactly one correct answer.
- FR-5: Submitting or publishing a test MUST fail with `VALIDATION` unless it has at least one question and every question is PUBLISHED with exactly one correct choice and at least two choices.
- FR-6: Publishing MUST create a new immutable `TestVersion` (version n+1) with a full snapshot and point the test at it. `publishAt` in the future keeps the test unavailable to students until then. Publishing is allowed from DRAFT, IN_REVIEW or PUBLISHED (a republish creates a new version); only ARCHIVED is refused.
- FR-7: Attempts already started or submitted MUST keep scoring against the version they began on; content edits reach students only after a republish.
- FR-8: Every content transition and edit MUST write an audit-log entry (e.g. `test.publish`, `question.update`, `question.bulk_import`).
- FR-9: CSV import MUST validate every row first (header columns, subject/topic names, choices, correct answer, duplicate or archived `externalKey`), with limits of 5 MB and 2000 rows. It returns row-level errors, and commits all rows in one transaction or none. Rows with a known `externalKey` update that question (FR-3 applies); others create DRAFT questions.
- FR-10: CSV export MUST round-trip with import and neutralise spreadsheet formula injection.
- FR-11: Admin preview MUST be available only to staff with `content.edit`, and is the only non-student view that includes answer keys before publication.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | a test containing an unapproved question | an editor submits it for review | `VALIDATION` is returned | `rankings-content.test.ts: "draft → review → approve → publish (versioned)…"` |
| AC-2 | a SUPPORT user | they try to submit a question or publish a test | `FORBIDDEN` is returned | same test |
| AC-3 | a test already IN_REVIEW | it is submitted again | `CONFLICT` is returned | same test |
| AC-4 | approved questions | the test is published | it is PUBLISHED with `currentVersion` 1 | same test |
| AC-5 | a published question | it is edited | it returns to DRAFT, version 2, one revision saved, and republishing fails until it is re-approved | same test |
| AC-6 | an attempt taken on version 1 | the question is edited and the test republished | the old result still shows the original stem and score | same test |
| AC-7 | a republish with `publishAt` one hour ahead | a student starts the test | `FORBIDDEN` (not yet available); version is 2 | same test |
| AC-8 | a published test | it is unpublished, then archived | it ends ARCHIVED, and `test.create/submit/publish/unpublish/archive` are audited | same test |
| AC-9 | a CSV with invalid rows, then a valid one | it is imported | invalid: nothing written, row-level errors; valid: all rows committed; export round-trips | `rankings-content.test.ts: "bulk import validates every row and is all-or-nothing; export round-trips"`, `misc.test.ts: "round-trips and neutralises spreadsheet formula injection"` |

## Non-functional requirements

- Integrity: snapshots are immutable; past attempts are reproducible (ADR-0005).
- Security: answer keys are visible only in admin preview and editing views (`content.edit`), and to students after submission (SPEC-001).
- Limits: CSV 5 MB / 2000 rows; the import transaction timeout is 180 s.

## Open questions

- [NEEDS CLARIFICATION: **Separation of duties.** One EDITOR can write a question, approve it (`content.review`) and publish the test (`content.publish`), and a test can be published straight from DRAFT, skipping test-level review. Question approval is enforced, but by anyone with the role, including the author. Is single-person publishing intended for this team size, or should approval require a different person than the last editor (and/or publishing require IN_REVIEW)? Owner: product owner.]

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-02 | Baseline spec written from existing code and tests; separation-of-duties question raised | Maintainers |
