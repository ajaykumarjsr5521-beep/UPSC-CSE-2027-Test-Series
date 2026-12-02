# WI-008: Baseline specs for the areas not yet specified

- Status: Proposed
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

- [ ] Specs for the admin content workflow and the study plan and reminders exist (next free SPEC numbers), with ACs mapped to existing tests (`rankings-content.test.ts`).
- [ ] Gaps where behaviour has no test are listed as new work items.

## Notes / risks / links

Ordered by risk: content workflow first (it affects what students see and are scored on).
