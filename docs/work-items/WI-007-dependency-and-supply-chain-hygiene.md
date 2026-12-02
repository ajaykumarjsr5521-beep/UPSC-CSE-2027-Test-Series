# WI-007: Automated dependency updates and vulnerability checks

- Status: Proposed
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-02
- PR: —

## Problem / value

There's no Dependabot config or `npm audit` gate. The app handles passwords and payments, so vulnerable dependencies are a direct risk.

## Scope

**In:** `.github/dependabot.yml` (npm, GitHub Actions, Docker; weekly, grouped minor and patch updates); an `npm audit --audit-level=high --omit=dev` step in CI; a base-image patch cadence.

**Out:** replacing dependencies.

## Acceptance criteria

- [ ] Dependabot opens grouped PRs, and CI fails on high or critical production vulnerabilities.

## Notes / risks / links

Patch bumps are "trivial" under WORKFLOW.md; major bumps need a work item.
