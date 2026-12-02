# Development workflow (spec-driven)

Every change follows one lifecycle. The artifacts are plain Markdown in the repo, so humans and AI agents read and review the same thing, and history lives in git.

```
Work item ──► Spec ──► Plan ──► Tasks ──► Implement ──► Verify ──► Close the loop
 (why/what)   (what,    (how)    (steps)    (code +       (CI +      (status, memory,
              testable)                      tests)        review)     ADRs, docs)
     ▲            │         │
     │            └─► ADR ◄─┘  significant decisions are recorded as ADRs
     └──────────── new work discovered along the way becomes a new work item
```

Gates: **the spec is reviewed before planning; the plan is reviewed before tasks; tasks are reviewed before implementation.** Never go from spec straight to code.

## Artifacts

| Artifact | Location | Answers | Lifecycle |
| --- | --- | --- | --- |
| Work item | `docs/work-items/WI-NNN-slug.md` | Why are we doing this, and what is the scope? | `Proposed → Ready → In progress → In review → Done` (or `Dropped`) |
| Spec | `docs/specs/SPEC-NNN-slug/spec.md` | What must the system do? How do we know it works? | `Draft → Approved → Implemented` (or `Deprecated`/`Superseded`) |
| Plan | `docs/specs/SPEC-NNN-slug/plan.md` | How will we build it: design, data, risks, tests? | Lives with the spec; updated when the approach changes |
| Tasks | `docs/specs/SPEC-NNN-slug/tasks.md` | What are the small, ordered, verifiable steps? | Checked off as implemented |
| ADR | `docs/adr/NNNN-slug.md` | Why did we choose X over Y? | `Proposed → Accepted → Deprecated / Superseded by ADR-NNNN` |
| Memory | `AGENTS.md`, `docs/memory/*` | What rules and lessons must every contributor know? | Curated continuously |

Templates: [work item](../work-items/_template.md) · [spec](../specs/_template/spec.md) · [plan](../specs/_template/plan.md) · [tasks](../specs/_template/tasks.md) · [ADR](../adr/0000-template.md).

## When to use what

| Change | Work item | Spec | Plan + tasks | ADR |
| --- | --- | --- | --- | --- |
| Typo, comment, docs wording, patch dependency bump | — | — | — | — |
| Bug fix already covered by a spec's acceptance criterion | ✓ (small) | add a regression test only | — | — |
| Bug that reveals missing or wrong behaviour in a spec | ✓ | update the spec (new revision) | if non-trivial | — |
| New feature or behaviour change | ✓ | ✓ new or revised | ✓ | if significant |
| Ops / infra / process work with no user-visible behaviour | ✓ | — | tasks in the work item | if significant |
| New dependency, data-model shift, security model, provider, deployment topology | ✓ | if behaviour changes | ✓ | ✓ |

An ADR is warranted when the decision is **hard to reverse**, **crosses module boundaries**, **affects security, money or data**, or a newcomer would reasonably ask "why is it done this way?".

## Step by step

### 1. Work item (Definition of Ready)

Create `WI-NNN` from the template and add it to [BACKLOG.md](../work-items/BACKLOG.md). It is **Ready** when:

- [ ] Problem and value are stated in one or two sentences (who benefits and why).
- [ ] Scope and explicit non-goals are listed.
- [ ] It is small enough to finish in a few days (INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable). If not, split it.
- [ ] Linked spec(s) exist or are named, and open questions are resolved or listed with an owner.
- [ ] Dependencies and risks (security, money, data, privacy) are identified.

### 2. Spec (what, not how)

- Write user-facing behaviour, rules and constraints, not implementation.
- Acceptance criteria use **Given / When / Then**, are numbered (`AC-1`, `AC-2`, …), and each maps to an automated test.
- List non-functional requirements (security, performance, accessibility, privacy) explicitly.
- Mark unknowns as `[NEEDS CLARIFICATION: …]`. A spec with open markers cannot be `Approved`.
- Changing an approved spec: edit it in place, add a row to its **Revision history**, and note what changed. The latest revision is the truth.

### 3. Plan (how)

- Design: modules touched, data model and migration strategy, API/action contracts, error cases.
- Check it against [PRINCIPLES.md](PRINCIPLES.md), `AGENTS.md` domain rules and existing ADRs. Any conflict means either the plan changes or a new ADR supersedes the old decision.
- Test strategy: which ACs are unit-tested and which are integration-tested.
- Risks and rollout: feature flags, backfills, backward compatibility, rollback.

### 4. Tasks

- Ordered, each small enough for one commit, each with a done-check (a test, a command or an observable behaviour).
- Tests come first or alongside, never "later".
- Mark tasks that can run in parallel with `[P]`.

### 5. Implement

- One task at a time; keep `npm run check` green at each commit.
- Commit messages follow Conventional Commits and reference the work item: `refactor(admin): move order queries into services (WI-009)`.
- If reality forces a change in approach, update the plan (and the spec, if behaviour changes) **before** continuing.

### 6. Verify (Definition of Done)

A work item is **Done** when:

- [ ] Every acceptance criterion is satisfied and covered by a passing automated test (test names cite the AC where practical).
- [ ] `npm run check` and `npm run docs:check` pass locally and in CI.
- [ ] Security, privacy and permission impact reviewed (`docs/SECURITY.md` updated if the model changed).
- [ ] Migrations are reviewed, additive and reversible, or the rollback is documented.
- [ ] User-facing docs, `docs/API.md` and `docs/DEPLOYMENT.md` reflect the change.
- [ ] The PR was reviewed by someone other than the author (for agent-authored work, a human).

### 7. Close the loop

- Spec status → `Implemented`; tasks all ticked; work item → `Done` with the PR link.
- New or superseded decisions are recorded as ADRs and the [ADR index](../adr/README.md) is updated.
- Lessons that would have saved time go in [docs/memory/lessons.md](../memory/lessons.md). Rules every contributor must follow go in `AGENTS.md`.
- Follow-up work becomes new work items, not TODO comments.

## Conflict resolution: the latest wins

Older guidance never silently coexists with newer guidance. When something new contradicts something old:

1. Identify the older artifact: spec, ADR, memory entry or doc.
2. **Spec:** revise it in place and add a revision-history row.
   **ADR:** write a new ADR, set the old one to `Superseded by ADR-NNNN`, and link both ways.
   **Memory/doc:** edit or delete the stale entry.
3. Do it in the same PR as the change that introduced the conflict.

Order of authority: latest maintainer instruction › newest accepted ADR › current spec revision › `AGENTS.md`/memory › existing code. See [ADR-0012](../adr/0012-spec-driven-development-and-latest-wins-precedence.md).

## Working with AI agents

- Point the agent at the work item and spec, not a chat description. The repo is the context.
- Ask the agent to draft spec → plan → tasks and **stop for review** at each gate.
- Agents must run `npm run check` and `npm run docs:check` and paste failures honestly.
- Agent-authored PRs get the same human review as any other PR.
