# SPEC-003: Payments and enrollment

- Status: Implemented
- Owner: Maintainers
- Work items: WI-000, WI-001, WI-029
- ADRs: ADR-0006, ADR-0007, ADR-0008, ADR-0009
- Last updated: 2026-12-04

## Summary

Students enroll in free series instantly, and in paid series through a provider checkout. Access is granted exactly once, and only after the server has verified the payment with the provider. Admins can refund, which revokes access. Lost callbacks are recovered by reconciliation.

## Scope

**In scope:** enrollment, order creation and reuse, checkout confirm and cancel, webhooks, reconciliation, refunds, receipts, enrollment management.

**Out of scope:** pricing UI, invoicing and GST compliance review (operational; see `docs/DEPLOYMENT.md`), and non-series products (`docs/EXTENDING.md`).

## Functional requirements

- FR-1: A free series MUST enroll immediately, without an order.
- FR-2: A paid series MUST create an order, or reuse an open order created within the last 30 minutes, and MUST NOT grant access at creation. Unverified users MUST NOT start checkout.
- FR-3: Access MUST be granted only by `applyProviderPayment`, after a valid signature **and** an authoritative provider fetch (or an HMAC-verified webhook) whose order, amount (paise) and currency match.
- FR-4: Duplicate or concurrent callbacks and webhooks MUST converge on one payment, one enrollment and one email.
- FR-5: A payment belonging to another user's order MUST NOT be applied.
- FR-6: A failed payment marks the order `FAILED` without access. An authorized but uncaptured payment stays `PENDING`. A later verified capture MUST still grant access, even after a failure or cancellation.
- FR-7: Webhooks with invalid signatures MUST be rejected. Valid ones are de-duplicated by event id and acknowledged with 2xx only after processing.
- FR-8: Refunds require the `orders.refund` permission and revoke access.
- FR-9: The sandbox provider MUST be refused in production.
- FR-10: With `PAYMENT_PROVIDER=none`, a paid series MUST be refused with a plain message before any order is created, and free series MUST still enroll. No webhook or reconciliation can grant access.

## Acceptance criteria

| ID | Given | When | Then | Test |
| --- | --- | --- | --- | --- |
| AC-1 | a paid series | checkout starts twice | one order is created and reused; no access is granted | `payments.test.ts: "creates an order without granting access; reuses the open order on retry"` |
| AC-2 | a forged client success (bad signature) | it is confirmed | nothing is granted | `payments.test.ts: "rejects forged client success…"` |
| AC-3 | a verified capture | callbacks and webhooks are delivered repeatedly | access is granted exactly once | `payments.test.ts: "verified capture grants access once despite duplicate callbacks and webhooks"` |
| AC-4 | another user's payment, or an amount mismatch | it is applied to my order | access is never granted | `payments.test.ts: "another user's payment cannot be applied…"`, `"amount mismatch never grants access"` |
| AC-5 | a failed, cancelled or authorized-only payment | it is processed | the status is FAILED or PENDING with no access, and a later verified capture still grants access | `payments.test.ts: "failed payments mark the order FAILED…"`, `"pending (authorized) payments stay PENDING…"`, `"cancelled checkout can still be paid…"` |
| AC-6 | a webhook with an invalid signature | it is received | it is rejected | `payments.test.ts: "rejects webhooks with invalid signatures"` |
| AC-7 | a paid order | a non-admin, then an admin, refunds it | only `orders.refund` holders can refund, and access is revoked | `payments.test.ts: "refund revokes access and is admin-only (orders.refund)"` |
| AC-8 | a free series, or an unverified user | they enroll | free enrolls instantly; the unverified user can't start checkout | `payments.test.ts: "free series enroll immediately without an order"`, `"unverified users cannot start checkout"` |
| AC-9 | payments switched off (`PAYMENT_PROVIDER=none`) | a student enrolls in a paid, then a free series | the paid one is refused with no order and no access; the free one enrolls | `payments.test.ts: "with payments switched off…"` |

## Non-functional requirements

- Security: fail closed; row lock (`SELECT … FOR UPDATE`) on orders; no card data stored.
- Reliability: `reconcile-payments` every 15 minutes resolves orders stuck in `CREATED` or `PENDING`.
- Known gap: the Razorpay adapter has not been exercised against Razorpay test mode (WI-001).

## Open questions

None.

## Revision history

| Date | Change | By |
| --- | --- | --- |
| 2026-12-02 | Baseline spec written from existing code and tests | Maintainers |
| 2026-12-04 | FR-10, AC-9: payments can be switched off (WI-029) | Maintainers |
