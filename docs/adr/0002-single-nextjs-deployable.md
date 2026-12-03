# ADR-0002: Ship one Next.js App Router deployable (modular monolith)

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0003, ADR-0009

## Context and problem statement

The platform needs SSR student pages, an admin portal, JSON endpoints for the exam client and payment callbacks, and background jobs. The team is small. Should these be separate services or one application?

## Decision drivers

- One team, one release cadence, low operational overhead.
- Shared types and validation between UI, actions and APIs.
- Horizontal scaling must remain possible.

## Considered options

1. A single Next.js 15 (App Router, React 19, TypeScript strict) app: pages, server actions and route handlers, with domain logic in `src/server/services`.
2. A separate SPA frontend plus a REST API service.
3. Microservices (exam, payments, content, notifications).

## Decision outcome

Chosen option: **a single Next.js deployable** (`output: "standalone"`), structured as a modular monolith. Domain logic lives in `src/server/services/*`; pure rules in `src/server/tests/*`; `src/app` stays thin.

### Consequences

- Good: one build, one image, one migration step; end-to-end type safety.
- Good: stateless instances (state lives in Postgres), so it scales horizontally (ADR-0003, ADR-0011).
- Bad: the framework couples UI and server; a future native app would need the route handlers expanded into a fuller API.
- Neutral: module boundaries are enforced by convention and review, not by deployment. See the layering principle in [PRINCIPLES.md](../process/PRINCIPLES.md) and WI-009.

### Confirmation

A single `Dockerfile`; CI builds one artifact. A new service or queue requires a new ADR.
