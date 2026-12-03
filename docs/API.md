# API reference

All endpoints return JSON. Errors have the shape `{ "error": string, "code": string, "fieldErrors"?: {field: message} }` with HTTP status 400/401/403/404/409/422/429/500. Unexpected errors never include internals.

**Authentication:** cookie session (`uts_session`, httpOnly, SameSite=Lax, Secure in production). **CSRF:** state-changing cookie-authenticated endpoints require a same-origin `Origin`/`Referer` header. Server actions get Next.js' built-in origin check.

## Exam attempts

| Method & path | Body | Notes |
| --- | --- | --- |
| `GET /api/attempts/:id` | — | Owner only. Exam state: questions **without answer keys or explanations**, saved answers, `serverNow`, `deadlineAt`. Finalises the attempt if the deadline passed. |
| `POST /api/attempts/:id/answers` | `{ answers: [{ questionId, selectedChoiceId \| null, markedForReview, timeSpentSec }] }` (≤ 200) | Idempotent upserts. Validates that each question and choice belongs to the attempt's frozen test version. Rejected after deadline + 15 s grace (the attempt is then auto-submitted). Returns `{ status, saved }`. |
| `POST /api/attempts/:id/events` | `{ type, meta?: { questionIndex }, answers? }` | Integrity events: `VISIBILITY_HIDDEN`, `WINDOW_BLUR`, `COPY_BLOCKED`, `CONTEXT_MENU_BLOCKED`, `PRINT_BLOCKED`, `SCREENSHOT_KEY`, `FULLSCREEN_EXIT`. Pending `answers` are saved first. In TIMED mode with policy `TERMINATE`, `VISIBILITY_HIDDEN`/`WINDOW_BLUR` finalise the attempt with reason `TAB_SWITCH`. Returns `{ status, terminated }`. Rate-limited (300/hour/attempt). |
| `POST /api/attempts/:id/submit` | `{ answers? }` | Idempotent; concurrent submissions score exactly once. |

Starting an attempt is a server action (`startAttemptAction`) that requires `consent: true`, verified email, and access (free test or active enrollment). Results are rendered server-side at `/results/:id` only after submission.

## Mistake notebook

Server actions in `src/app/actions/notebook.ts` (SPEC-007): `retryQuestionAction`, `revealAnswerAction`, `setBookmarkAction`, `restoreQuestionAction`. They require a verified email and work only on questions from the student's own submitted attempts (`NOT_FOUND` otherwise). The answer key and explanation are returned only by a retry or a reveal.

## Payments

| Method & path | Body | Notes |
| --- | --- | --- |
| `POST /api/payments/confirm` | `{ orderId, providerPaymentId, signature }` | Checkout callback. Verifies the provider signature (HMAC over `order_id|payment_id`), then **fetches the payment from the provider** and checks order, amount and currency before granting access. Returns `{ status }` (`PAID`, `PENDING`, `FAILED`, …). |
| `POST /api/payments/cancel` | `{ orderId }` | Cancels an unpaid `CREATED` order (a later verified capture still marks it paid). |
| `POST /api/payments/webhook/:provider` | raw provider payload | HMAC-verified over the raw body (`X-Razorpay-Signature`), de-duplicated by event id (`X-Razorpay-Event-Id`). Handles `payment.captured/authorized/failed`, `refund.processed/failed`. Responds 2xx only after successful processing so the provider retries failures. |
| `POST /api/payments/sandbox/simulate` | `{ orderId, outcome: captured\|failed\|authorized, webhook? }` | **Development only** (sandbox provider; refused in production). Acts as the simulated gateway. |

Enrollment is the `enrollAction` server action: free series enroll immediately; paid series create (or reuse within 30 min) an order and redirect to `/checkout/:orderId`.

## Operations

| Method & path | Notes |
| --- | --- |
| `GET /api/health` | `200 {status:"ok"}` when the database is reachable, else `503`. |
| `POST /api/cron/:job` | `Authorization: Bearer $CRON_SECRET`. Jobs: `outbox` (send queued email, retries with backoff), `reminders` (scheduled-test reminders, idempotent), `reconcile-payments` (resolve CREATED/PENDING orders with the provider), `finalize-attempts` (auto-submit expired timed attempts), `notebook-sync` (copy outcomes of older submitted attempts to the mistake notebook, 200 per run, idempotent), `cleanup` (expired sessions, tokens, rate-limit rows). |
| `GET /admin/questions/export?subjectId=&status=` | CSV export (permission `content.edit`). |

## Server actions

Forms use React server actions in `src/app/actions/*.ts` and `src/app/admin/**/actions.ts`. Each action re-checks authentication and the specific permission (see `src/server/auth/permissions.ts`), validates input with Zod and returns `{ ok, message }` or `{ ok: false, error, fieldErrors }`.

## Rate limits (PostgreSQL-backed, shared across instances)

| Action | Limit |
| --- | --- |
| Login | 30 / 15 min per IP, 8 / 15 min per email |
| Register | 10 / hour per IP |
| Password reset request | 10 / hour per IP, 3 / hour per email |
| Resend verification | 3 / hour per user |
| Change password | 5 / 15 min per user |
| Start attempt | 30 / hour per user |
| Notebook retries and reveals | 300 / hour per user, shared |
| Checkout start / confirm | 20 / 30 per hour per user |
