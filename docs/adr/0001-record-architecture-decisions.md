# ADR-0001: Record architecture decisions as MADR-style ADRs

- Status: Accepted
- Date: 2026-12-02
- Deciders: Maintainers
- Supersedes: —
- Related: ADR-0012

## Context and problem statement

The platform was built quickly, and the reasoning behind its key choices (sessions, scoring, payments, integrity) lives only in code comments and in its authors' heads. New contributors and AI coding agents keep re-asking, and sometimes undoing, settled decisions. How do we keep the "why" durable and reviewable?

## Decision drivers

- Decisions must be reviewable in the same PR as the code.
- Lightweight enough that people actually write them.
- Readable by both humans and AI agents with no extra tooling.

## Considered options

1. Markdown ADRs in the repo using a trimmed MADR template.
2. A wiki or Confluence page.
3. No formal record (code comments and commit messages only).

## Decision outcome

Chosen option: **Markdown ADRs in `docs/adr/`**, numbered `NNNN-kebab-title.md`, using [0000-template.md](0000-template.md) (based on [MADR](https://adr.github.io/madr)).

- Statuses: `Proposed`, `Accepted`, `Rejected`, `Deprecated`, `Superseded by ADR-NNNN`.
- Accepted ADRs are immutable. A change of decision means a new ADR that supersedes the old one; only the old ADR's `Status` line is edited.
- Decisions already embodied in the code when this process started are recorded retroactively as ADR-0002 to ADR-0011.

### Consequences

- Good: decisions are versioned with the code and visible in review; agents can load them as context.
- Bad: a little writing overhead per significant change.
- Neutral: the index ([README.md](README.md)) must be kept in sync, which `npm run docs:check` enforces.

### Confirmation

`npm run docs:check` validates each ADR's header fields, status values, supersede links and its presence in the index.
