# WI-008: Baseline specs for the areas not yet specified

- Status: In progress
- Type: Docs
- Priority: P3
- Specs: —
- ADRs: ADR-0012
- Created: 2026-12-02
- PR: —

## Problem / value

Only attempts, scoring, payments and accounts have specs. The admin content workflow (draft → review → publish, versions, CSV import and export), the study plan and reminders, analytics and streaks, support, announcements and notifications have none. Agents changing them have no reference.

## Scope

**In:** a baseline `spec.md` per area, written from the code and tests, using the same format as SPEC-001 to SPEC-004. Write each when the area next changes, or proactively for areas with the most churn.

**Out:** behaviour changes.

## Acceptance criteria

- [x] Specs for the admin content workflow (SPEC-005) and the study plan and reminders (SPEC-006) exist, with ACs mapped to tests. SPEC-006 needed new tests (`study-plan.test.ts`) for 4 of its 5 ACs.
- [ ] Gaps where behaviour has no test are listed as new work items. So far: the schedule publish guard (noted in SPEC-006, low risk). SPEC-005 is Draft pending the separation-of-duties decision.
- [ ] Remaining areas: analytics and streaks, support, announcements and notifications.

## Notes / risks / links

Ordered by risk: content workflow first (it affects what students see and are scored on).
