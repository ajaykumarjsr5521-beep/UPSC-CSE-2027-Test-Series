@AGENTS.md

## Claude Code specifics

- `AGENTS.md` (imported above) is the single shared source of project rules. Put new shared rules there, not here.
- Use plan mode for anything that needs a spec: draft/refresh `spec.md` → `plan.md` → `tasks.md`, get them reviewed, then implement task by task.
- Before finishing, run `npm run check` and `npm run docs:check`, and report failures with their output rather than declaring success.
- Personal or machine-specific notes go in `CLAUDE.local.md` (git-ignored), which must also start with `@AGENTS.md` so the shared rules still load.
