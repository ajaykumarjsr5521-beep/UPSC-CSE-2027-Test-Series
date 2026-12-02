# Engineering principles

These principles guide day-to-day decisions on this codebase. They were chosen from widely adopted industry practice (see [Sources](#sources)) and adapted to this project: a security-sensitive, money-handling, single-deployable web app maintained by a small team working with AI coding agents.

When a principle conflicts with a newer accepted ADR or spec revision, the newer artifact wins and this file is updated in the same PR (see [ADR-0012](../adr/0012-spec-driven-development-and-latest-wins-precedence.md)). When two principles conflict, prefer the one earlier in the list.

> This file replaces the earlier draft `docs/constitution.md` (2026-12-02). Its rules and their checks were merged here; this is the single source of engineering principles.

## Non-negotiables and how they are checked

A rule that cannot be checked is a wish, so every non-negotiable has a check.

| # | Rule | Check |
| --- | --- | --- |
| N1 | Behaviour changes start from an approved spec (see [WORKFLOW.md](WORKFLOW.md)). | PR template links WI + spec; reviewer rejects behaviour changes without one. |
| N2 | The server alone decides authorization, answer-key release, scores, ranks, prices and payment state. "Not yours" returns the same `404` as "does not exist". | Integration tests in `tests/integration/`; `docs/SECURITY.md` updated with any boundary change. |
| N3 | Marks are integer hundredths, money is integer **paise** (`*Paise` columns). No floating point on either. | Unit tests in `tests/unit/scoring.test.ts`; review. |
| N4 | Every retryable transition (submit, autosave, payment callback, webhook, email enqueue, cron job) is idempotent: conditional claim, row lock, unique key or `dedupeKey`. | A duplicate/concurrency test for each new retryable path (pattern: `payments.test.ts`, `attempts.test.ts`). |
| N5 | Attempts score against the immutable `TestVersion` snapshot they started on. | `rankings-content.test.ts` versioning test. |
| N6 | All external input (forms, JSON, CSV, webhooks, env) is parsed with Zod at the edge (`parseOrThrow`); errors are `AppError` with a stable `code`; unexpected errors go through `logUnexpected`. | Lint, typecheck, review. |
| N7 | Significant decisions are ADRs; accepted ADRs are never rewritten, only superseded. | `npm run docs:check`; PR template question. |
| N8 | No invasive proctoring; minimum personal data; sensitive admin actions write a redacted audit entry. | Audit-redaction unit test; review against `docs/SECURITY.md`. |

## 1. Correctness and safety first

1. **The server is the trust boundary.** Validate every input with Zod at the edge, authorize every action against a specific permission, and compute everything that matters (scores, ranks, prices, access) on the server.
2. **Make illegal states unrepresentable.** Prefer enums, discriminated unions and database constraints over comments and conventions. TypeScript `strict` stays on.
3. **Idempotent and concurrency-safe by default.** Any handler that a client, provider or scheduler may call twice must be safe to call twice. Claim state with conditional updates or row locks.
4. **Fail closed.** If verification is uncertain (bad signature, missing provider data, unknown event type), grant nothing and record why.
5. **Secure by default.** Least privilege, no secrets in code, logs or audit details, data minimisation (collect only what a feature needs). Follow the OWASP Top 10 and ASVS for web features.

## 2. Specs drive the work

6. **Specify before you build.** Intent (what and why) is written down and reviewed before implementation (how). The spec is the source of truth for behaviour; code is its implementation. See [WORKFLOW.md](WORKFLOW.md).
7. **Acceptance criteria are testable.** Each criterion is Given/When/Then and maps to at least one automated test. Roughly 6–9 criteria per spec; more than about 10 means the spec should be split.
8. **Record significant decisions.** Architecturally significant or hard-to-reverse choices get an ADR, with the options considered and their consequences. ADRs are immutable once accepted: supersede them, don't rewrite them.
9. **Latest decision wins, explicitly.** When newer guidance contradicts older guidance, update or supersede the older artifact in the same change so there is only ever one live truth.

## 3. Simplicity

10. **KISS and YAGNI.** Build what the current spec needs. Extension points exist ([EXTENDING.md](../EXTENDING.md)); don't build speculative features on top of them.
11. **Pure core, thin shell, dependencies point inward.** `src/app` (pages, actions, route handlers) → `src/server/services` (use cases) → `src/server/tests`, `src/lib` (pure logic) and `src/server/db` (Prisma). Pages, actions and route handlers only parse, authorize, call one service and map errors. **Code in `src/app` and `src/components` must not import the `prisma` client** (type-only imports from `@prisma/client` are fine). ESLint `no-restricted-imports` enforces this; the health route is the one exception ([WI-009](../work-items/WI-009-move-direct-prisma-access-out-of-app-layer.md)). Pure modules never import `db`.
12. **DRY knowledge, not just code.** One source of truth per rule (a schema, a permission map, an env reader). Small duplication of code is fine; duplicated business rules are not.
13. **Boring technology.** Prefer the platform (Postgres, Next.js, Web APIs) over new dependencies. A new runtime dependency needs a reason in the PR, and an ADR if it is hard to remove.

## 4. Quality is built in

14. **Test pyramid, real database.** Pure logic gets fast unit tests. Anything touching the database, money, auth or attempts gets integration tests against **real Postgres**. Don't mock Prisma; mock only true externals (payment gateway, SMTP), and only through their provider interfaces. For domain logic and bug fixes, write the failing test from the acceptance criterion first (red → green → refactor).
15. **Small, reversible changes.** Small PRs, trunk-based on `main`, one concern per PR, each green on `npm run check`. Commits follow [Conventional Commits](https://www.conventionalcommits.org) and cite the work item: `feat(payments): retry reconcile on 5xx (WI-004)`. Migrations are forward-only and backward-compatible with the running release (expand → migrate → contract).
16. **Automate the rules.** Formatting, linting, types, tests, schema validation and docs structure are enforced in CI, not by review comments.
17. **Boy-scout rule.** Leave touched code a little better, but keep refactors in separate commits from behaviour changes.

## 5. Accessible and resilient UX

- **Accessible by default.** Pages work at phone width, support keyboard navigation with visible focus, use labelled form fields and meet [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA contrast.
- **Resilient exam state.** Exam state survives refreshes and flaky networks: autosave, a server-authoritative deadline, and `keepalive` on termination.
- **Honest limits.** UI and docs say plainly what a control cannot do; the integrity measures are deterrents, and the docs say so.

## 6. Operability

18. **Observable by design.** Structured logs without PII or secrets, health checks, and an audit log for privileged actions. Every scheduled job is safe to re-run.
19. **Twelve-factor configuration.** All configuration comes from the environment through `src/server/env.ts`; the same build runs in every environment.
20. **Document what an operator needs.** Deployment, recovery and provider setup live in [DEPLOYMENT.md](../DEPLOYMENT.md) and stay current with the code.

## 7. Working with AI coding agents

21. **Agents follow the same process as humans.** Work item → spec → plan → tasks → code, with a human review gate at spec and plan.
22. **Give agents only project-specific instructions.** `AGENTS.md` holds rules the agent cannot infer from the code. Keep it short; move style rules into tooling.
23. **Agents verify, then report honestly.** Run `npm run check` and `npm run docs:check`; report failures with their output. Never claim something was tested if it wasn't.
24. **Memory is curated.** Learnings that prevent future mistakes go in [docs/memory/lessons.md](../memory/lessons.md); decisions go in ADRs; behaviour goes in specs. Don't record what git history or the code already says.

## Sources

- Spec-driven development: [GitHub Spec Kit](https://github.com/github/spec-kit); Addy Osmani, ["How to write a good spec for AI agents"](https://addyosmani.com/blog/good-spec/); ["Spec-Driven Development" (arXiv 2602.00180)](https://arxiv.org/html/2602.00180v1); [Built In on when SDD fits](https://builtin.com/articles/spec-driven-development-ai-assisted-software-engineering).
- ADRs: [MADR](https://adr.github.io/madr); [AWS Prescriptive Guidance: ADR process](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html) and [best practices](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/best-practices.html); Michael Nygard, "Documenting Architecture Decisions" (2011).
- Agent memory: [Claude Code memory docs](https://code.claude.com/docs/en/memory); [agents.md](https://agents.md).
- Work items: [Agile Alliance: Definition of Ready](https://agilealliance.org/glossary/definition-of-ready); [Atlassian: Definition of Ready](https://www.atlassian.com/agile/project-management/definition-of-ready); [ProductPlan: Acceptance criteria](https://www.productplan.com/glossary/acceptance-criteria); INVEST (Bill Wake).
- General: [The Twelve-Factor App](https://12factor.net); [OWASP Top 10](https://owasp.org/www-project-top-ten/) and [ASVS](https://owasp.org/www-project-application-security-verification-standard/); [trunk-based development](https://trunkbaseddevelopment.com); Martin Fowler, ["Practical Test Pyramid"](https://martinfowler.com/articles/practical-test-pyramid.html).
