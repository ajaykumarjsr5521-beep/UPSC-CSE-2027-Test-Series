# ADR-0007: Pluggable payment provider, server-verified, with a signed sandbox

- Status: Accepted
- Date: 2026-12-02 (recorded retroactively)
- Deciders: Maintainers
- Supersedes: —
- Related: SPEC-003, WI-001

## Context and problem statement

Paid series are sold in India (Razorpay is the target gateway). Access must never be granted on the client's word, callbacks and webhooks arrive duplicated, late or out of order, and developers need to exercise the full flow locally without real money. How do we integrate payments?

## Decision drivers

- No access without provider-verified payment, with matching order, amount and currency.
- Exactly one payment, enrollment and receipt, regardless of duplicate or concurrent callbacks.
- Local and CI testability without the real gateway.
- The ability to add or switch providers.

## Considered options

1. A `PaymentProvider` interface (`src/server/payments/provider.ts`) with Razorpay and HMAC-signed sandbox implementations; a single grant path, `applyProviderPayment`, using `SELECT … FOR UPDATE`; webhooks de-duplicated by event id; a reconcile job.
2. Razorpay SDK calls spread across route handlers.
3. A hosted checkout that redirects with a status flag.

## Decision outcome

Chosen option: **the provider interface with one grant path**. Signature verification **and** an authoritative fetch from the provider (or an HMAC-verified webhook) are required before `applyProviderPayment` marks the order `PAID` and grants an enrollment. The sandbox provider is refused when `NODE_ENV=production`. `reconcile-payments` resolves orders that stay `CREATED` or `PENDING`.

### Consequences

- Good: forged or duplicated callbacks are harmless; the whole flow is tested in CI through the sandbox.
- Bad: the Razorpay adapter itself is **not yet verified against Razorpay's servers** (WI-001).
- Neutral: a new provider means implementing the interface and updating the CSP in `next.config.ts`.

### Confirmation

`tests/integration/payments.test.ts` (forged signature, duplicate callbacks and webhooks, amount mismatch, cross-user payment, refunds) and `tests/unit/misc.test.ts` (sandbox signatures).
