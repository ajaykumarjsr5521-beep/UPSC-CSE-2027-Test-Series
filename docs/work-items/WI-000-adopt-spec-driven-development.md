# WI-000: Adopt spec-driven development, ADRs, work items and project memory

- Status: Done
- Type: Docs
- Priority: P1
- Specs: SPEC-001, SPEC-002, SPEC-003, SPEC-004
- ADRs: ADR-0001, ADR-0012
- Created: 2026-12-02
- PR: —

## Problem / value

The platform's intent and design rationale existed only in code and in its authors' heads, which made AI-assisted changes risky (guessed requirements, re-litigated decisions). A written, reviewable source of truth lets humans and agents change the system safely.

## Scope

**In:** workflow and principles (researched); ADR process plus retroactive ADRs; baseline specs for attempts, scoring, payments and accounts; work-item process and initial backlog; agent memory (`AGENTS.md`, `CLAUDE.md`, `docs/memory/`); `docs:check` validation in CI; PR template.

**Out:** specs for the remaining areas (WI-008), and fixing the gaps found (WI-001 to WI-009).

## Acceptance criteria

- [x] `docs/process/WORKFLOW.md` and `docs/process/PRINCIPLES.md` exist and cite their sources.
- [x] ADR-0001 to ADR-0012 exist, are indexed, and pass `npm run docs:check`.
- [x] SPEC-001 to SPEC-004 exist, with each acceptance criterion mapped to an existing test.
- [x] `AGENTS.md` holds project-specific rules and the latest-wins precedence; `CLAUDE.md` imports it.
- [x] `npm run docs:check` runs in CI.
- [x] Conflicting parallel draft (`docs/constitution.md`) merged into `PRINCIPLES.md` and removed (latest wins).

## Notes / risks / links

Research sources are listed at the end of [PRINCIPLES.md](../process/PRINCIPLES.md).
