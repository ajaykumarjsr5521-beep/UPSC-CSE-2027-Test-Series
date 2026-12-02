# Project memory

Memory is how this project avoids relearning the same things. It is **curated**: an entry earns its place only if removing it would cause someone (human or agent) to make a mistake. Don't record what the code, tests or git history already say.

## Where each kind of knowledge lives

| Kind | Home | Loaded by agents? | Changes how |
| --- | --- | --- | --- |
| Rules every contributor must follow | [`AGENTS.md`](../../AGENTS.md) (imported by `CLAUDE.md`) | Every session | Edit; keep it short |
| Why we built it this way | [`docs/adr/`](../adr/README.md) | On demand | New ADR supersedes old |
| What the system must do | [`docs/specs/`](../specs/README.md) | On demand | Revise in place + revision row |
| What we're doing next | [`docs/work-items/`](../work-items/BACKLOG.md) | On demand | Status updates |
| Gotchas and lessons learned | [lessons.md](lessons.md) | On demand (linked from `AGENTS.md`) | Append; prune when obsolete |
| Domain vocabulary | [glossary.md](glossary.md) | On demand | Edit |
| Personal, machine-specific notes | `CLAUDE.local.md` (git-ignored) | That developer's sessions | Personal |

## Rules

- **Latest wins.** When a lesson or rule becomes wrong, edit or delete it in the same PR that made it wrong. Never leave two contradictory entries ([ADR-0012](../adr/0012-spec-driven-development-and-latest-wins-precedence.md)).
- **Promote, don't duplicate.** If a lesson becomes a rule everyone must follow, move it to `AGENTS.md`. If it becomes a decision, write an ADR. If it can be enforced by a lint rule, test or CI step, do that and delete the prose.
- **Every "never" needs an "instead".**
- **No secrets, personal data or credentials**, ever.
