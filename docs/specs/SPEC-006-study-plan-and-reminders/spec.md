# SPEC-006: Study plan and scheduled-test reminders

- Status: Implemented
- Owner: Maintainers
- Work items: WI-008
- ADRs: ADR-0008, ADR-0009
- Last updated: 2026-12-02

## Summary

Staff publish syllabus-based study schedules: topics with study windows, optional recommended tests and test dates, optionally linked to a series. Students follow a schedule, see a timeline with progress, overdue items and what's next, mark topics as done, and get in-app and email reminders before scheduled tests, within the lead time they choose.

## Users and scenarios

- As a student, I want a day-by-day plan in my own timezone, so that I know what to study today and what I've fallen behind on.
- As a student, I want a reminder before each scheduled test, at a lead time I choose, and only once.
- As an enrolled student, I want the series' study plan to appear without extra steps.

## Scope

**In scope:** following and unfollowing, the timeline, topic progress, enrollment auto-subscription, the `reminders` job, admin schedule management (permission and publish guard).

**Out of scope:** streak calculation (`src/server/tests/streaks.ts`), email delivery (ADR-0008), notification UI.

## Functional requirements

- FR-1: Only PUBLISHED schedules are visible or followable; others return `NOT_FOUND`.
- FR-2: The timeline MUST classify each item as `past`, `current` or `future` by comparing its study window with **today in the student's timezone**. An item is `overdue` when it is past and not COMPLETED.
- FR-3: Progress MUST report completed/total, a rounded percentage and the overdue count. `next` is the first not-completed item in plan order; `nextTest` is the first item with a future test date and a published recommended test.
- FR-4: A recommended test that is not PUBLISHED MUST be hidden (shown as none).
- FR-5: Setting topic progress (`NOT_STARTED` | `IN_PROGRESS` | `COMPLETED`) MUST also subscribe the student to the schedule. Re-completing keeps the first `completedAt`; leaving COMPLETED clears it. Only the first transition into COMPLETED credits one study activity (streaks). Other values are `VALIDATION` errors.
- FR-6: Enrolling in a series MUST subscribe the student to that series' PUBLISHED schedules (not drafts).
- FR-7: The `reminders` job MUST, for each upcoming test (≤ 168 h ahead) in a published schedule, notify each ACTIVE subscriber once their lead time is reached (`reminderLeadHours`, else the configured default): one in-app notification, plus an email only if the student opted in and email reminders are enabled. Rerunning MUST NOT duplicate (`dedupeKey` per user, item and test time). The job does nothing when reminders are disabled in settings.
- FR-8: Managing schedules requires `schedule.manage`; a schedule cannot be published without at least one item.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | a plan with past, current and future topics, the current one completed, student in Asia/Kolkata | the plan is viewed | phases and overdue are correct; progress 1/3 (33 %), 1 overdue; next = the past topic; nextTest = the future topic's test | `study-plan.test.ts: "derives phase, overdue, progress, next item and next test in the student's timezone"` |
| AC-2 | the recommended test is unpublished, then the plan is unpublished | the plan is viewed or followed | the recommended test is hidden; then `NOT_FOUND` | `study-plan.test.ts: "hides recommended tests that are not published, and 404s unpublished plans"` |
| AC-3 | a student marks a topic COMPLETED twice, then IN_PROGRESS, then an invalid status | progress is saved | subscribed; first `completedAt` kept; one study activity; cleared on IN_PROGRESS; invalid value → `VALIDATION` | `study-plan.test.ts: "subscribes the student, keeps the first completion time, and credits one study activity"` |
| AC-4 | a series linked to a published and a draft schedule | a student enrolls | they are subscribed to the published one only | `study-plan.test.ts: "subscribes a newly enrolled student to the series' published schedules only"` |
| AC-5 | three subscribers with different lead times, one opted out of email | the reminders job runs twice | 2 notifications and 1 email the first time, none the second; the student outside their lead time gets nothing | `rankings-content.test.ts: "sends one reminder per student within their lead time and respects opt-out"` |

## Non-functional requirements

- Idempotency: reminders are de-duplicated by `dedupeKey`, and are safe to run every 15 minutes or concurrently (ADR-0009).
- Privacy: reminder emails go only to opted-in, ACTIVE accounts; deleted accounts lose their subscriptions (SPEC-004).

## Open questions

None. FR-8's publish guard (`setScheduleStatus`) has no automated test yet. It is admin-only and low risk, so it is noted here rather than blocking.

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-02 | Baseline spec from code. Added `tests/integration/study-plan.test.ts` for AC-1 to AC-4, which had no tests; mutation-checked (removing the overdue rule or the published-only filter fails them). | Maintainers |
