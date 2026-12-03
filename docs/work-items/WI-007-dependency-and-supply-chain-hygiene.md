# WI-007: Automated dependency updates and vulnerability checks

- Status: Done
- Type: Chore
- Priority: P2
- Specs: —
- ADRs: —
- Created: 2026-12-02
- PR: —

## Problem / value

There was no Dependabot config or `npm audit` gate. The app handles passwords and payments, so vulnerable dependencies are a direct risk.

## Scope

**In:** `.github/dependabot.yml` (npm, GitHub Actions, Docker; weekly, grouped minor and patch updates); a CI gate on high and critical production advisories; a base-image patch cadence (Dependabot `docker` ecosystem, weekly).

**Out:** replacing dependencies. The major upgrades the gate found are WI-010 to WI-013.

## Acceptance criteria

- [x] Dependabot is configured for npm, GitHub Actions and Docker with grouped minor and patch PRs (`.github/dependabot.yml`). It takes effect once the config is on the default branch.
- [x] CI fails on high or critical production vulnerabilities: `npm run audit:gate` (`scripts/audit-gate.ts`) runs right after `npm ci`.

## Outcome (2026-12-02)

- **Design change from scope:** a plain `npm audit --audit-level=high` step would have failed CI immediately, with 7 high advisories whose only fixes are major upgrades. Instead, `audit:gate` fails on any high/critical advisory **not** in `.github/audit-allowlist.json`. Each allowlist entry needs a reason, a `WI-NNN` and an expiry date. Expired and stale entries also fail, so accepted risk stays visible and temporary.
- **Findings:** 9 high advisories across 5 packages. nodemailer was fixed immediately (WI-010, 4 advisories removed). The other 5 were allowlisted; all have since been fixed (WI-011, WI-012, WI-013), and the allowlist is empty:

| Advisory | Package | Work item | Expires |
| --- | --- | --- | --- |
| GHSA-mrhx-c7xc-m3w5 | zod | WI-011 (fixed 2026-12-02, entry removed) | — |
| GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849 | postcss (via next) | WI-012 (fixed 2026-12-02, entries removed) | — |
| GHSA-ggr8-5vv4-36mx, GHSA-7589-6fvf-x4pw | deepmerge-ts, effect (via prisma) | WI-013 (fixed 2026-12-02; effect via npm override) | — |

- **Verified:** the gate passes with the allowlist; a negative test with an expired entry and a stale entry fails with both reported.
- **Not in `npm run check`:** `npm audit` needs network, so the gate runs in CI only.

## Notes / risks / links

Patch bumps are "trivial" under WORKFLOW.md; major bumps need a work item. Moderate advisories (for example in dev dependencies) are not gated; review them during Dependabot PRs.
