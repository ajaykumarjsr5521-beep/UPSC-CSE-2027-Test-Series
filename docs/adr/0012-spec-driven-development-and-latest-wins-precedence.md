# ADR-0012: Adopt spec-driven development, with "latest wins" conflict resolution

- Status: Accepted
- Date: 2026-12-02
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0001, [WORKFLOW.md](../process/WORKFLOW.md), [PRINCIPLES.md](../process/PRINCIPLES.md), WI-000

## Context and problem statement

The codebase was produced fast, largely with AI coding agents, and its intended behaviour exists only implicitly in code, tests and a few docs. Without written intent, agents and humans "vibe code": they guess requirements, drift from earlier decisions, and leave contradictory guidance behind. A draft "constitution" (`docs/constitution.md`) and this process were also written in parallel on the same day, with overlapping and partly conflicting rules. How do we make intent explicit, keep it current, and resolve conflicts between old and new guidance?

## Decision drivers

- Intent is reviewed before code, because a spec is cheaper to fix than code.
- One live source of truth per topic; no silent contradictions.
- The process should be light enough for a small team and usable by AI agents directly from the repo.
- Industry practice: spec → plan → tasks with review gates (GitHub Spec Kit, Kiro); ADRs (MADR, AWS guidance); a Definition of Ready and Done with Given/When/Then acceptance criteria.

## Considered options

1. In-repo spec-driven workflow: work items → spec → plan → tasks → implementation, with ADRs and curated memory, all in Markdown, enforced by `docs:check` in CI, with **latest-wins** precedence.
2. Adopt a tool (Spec Kit CLI, Kiro) wholesale.
3. Keep the current informal approach (README and docs only).
4. A constitution that ranks itself above all ADRs (the draft `docs/constitution.md`).

## Decision outcome

Chosen option: **option 1**. The structure is defined in [WORKFLOW.md](../process/WORKFLOW.md); principles live in [PRINCIPLES.md](../process/PRINCIPLES.md); agent and contributor memory lives in `AGENTS.md` (imported by `CLAUDE.md`) and `docs/memory/`.

**Precedence when sources conflict (the latest wins):**

1. The most recent explicit maintainer instruction.
2. The newest **Accepted** ADR on the topic. Older conflicting ADRs are marked `Superseded by ADR-NNNN`.
3. The current revision of the relevant spec (revisions are logged in the spec).
4. `docs/process/PRINCIPLES.md`, `AGENTS.md` and `docs/memory/*`.
5. Existing code. Code that contradicts 1–3 is either a bug or evidence of a stale spec; decide which and fix the stale side.

**Whoever introduces the newer guidance updates or supersedes the older artifact in the same change.** This applied immediately: the parallel `docs/constitution.md` draft was merged into `PRINCIPLES.md` and deleted, and its rule ranking a constitution above newer ADRs was rejected in favour of the order above.

Existing behaviour was captured in baseline specs SPEC-001 to SPEC-004 (status `Implemented`), and known gaps were filed as work items WI-001 onwards.

### Consequences

- Good: agents and humans work from the same reviewed intent; decisions and their reversals are traceable.
- Good: CI catches broken links, missing statuses and ADR index drift.
- Bad: more up-front writing for behaviour changes; trivial changes are explicitly exempt to limit the overhead.
- Neutral: specs for areas not yet covered (admin content workflow, study plan, notifications, analytics) are written when those areas next change, not all at once.

### Confirmation

`npm run docs:check` in CI; the PR template requires WI, spec and ADR links and the Definition-of-Done checklist.
