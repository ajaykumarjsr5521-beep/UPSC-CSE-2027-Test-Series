# WI-001: Verify the Razorpay adapter end to end in Razorpay test mode

- Status: Proposed
- Type: Ops
- Priority: P0
- Specs: SPEC-003
- ADRs: ADR-0007
- Created: 2026-12-02
- PR: —

## Problem / value

`src/server/payments/razorpay.ts` was written against Razorpay's documented API but has never talked to Razorpay. All payment tests run against the sandbox provider. Taking real money with an unexercised adapter risks failed captures, or access that is never granted, at launch.

## Scope

**In:** run the DEPLOYMENT.md step-6 scenarios in Razorpay test mode (success, failure, closed checkout, duplicate webhooks, authorized → captured, refund); fix discrepancies; record the results here.

**Out:** live keys and KYC (operational), and new payment features.

## Acceptance criteria

- [ ] Every SPEC-003 acceptance criterion (AC-1 to AC-8) is observed to hold against Razorpay test mode, with evidence (order ids and screenshots) linked here.
- [ ] Any adapter fix comes with a regression test, using recorded Razorpay payloads as fixtures.

## Tasks

- [ ] Create a test-mode account; set `PAYMENT_PROVIDER=razorpay` and the test keys on a staging deploy.
- [ ] Configure the webhook (events listed in DEPLOYMENT.md) and run each scenario.
- [ ] Capture real webhook payloads as test fixtures; add a parser test for `parseWebhook`.

## Notes / risks / links

Requires a reachable HTTPS staging URL for webhooks. Blocks go-live.
