# WI-029: Go live on free hosting (Render + Neon) with payments switched off

- Status: In review
- Type: Ops
- Priority: P0
- Specs: SPEC-003
- ADRs: ADR-0007, ADR-0008
- Created: 2026-12-04
- PR: —

## Problem / value

The maintainer wants the site live today at no hosting cost, before Razorpay KYC is approved. Two things stopped that: the app refuses to start in production without a real payment provider, and free hosts (Render, Railway Hobby) block outbound SMTP, so verification emails could not be sent and students could not take tests.

## Scope

**In:** `PAYMENT_PROVIDER=none` (paid enrollment refused with a friendly message, free tests work); `EMAIL_TRANSPORT=resend` (HTTPS email API); a database-free liveness route; a Render Blueprint; deployment and scheduling steps for Render free, Neon free and cron-job.org.

**Out (non-goals):** Razorpay verification (WI-001); hiding buy buttons while payments are off; backups beyond Neon's built-in history (WI-003); log aggregation and alerts (WI-002).

## Acceptance criteria

- [x] SPEC-003 AC-9: with payments off, a paid series is refused without an order and free series still enroll.
- [x] Given `EMAIL_TRANSPORT=resend`, when an email is sent, then it is posted to Resend's API and errors carry only the HTTP status (`tests/unit/email-resend.test.ts`).
- [x] `GET /api/health/live` answers without a database query.
- [ ] The site is reachable on Render, registration sends a verification email, and a free mock can be taken end to end.

## Tasks

- [x] Disabled payment provider and env option
- [x] Resend transport and env option
- [x] Liveness route and `render.yaml`
- [x] DEPLOYMENT.md section, `.env.example`
- [ ] Maintainer: create Neon, Resend and Render accounts and deploy (DEPLOYMENT.md)

## Definition of Ready

- [x] Problem and value stated · [x] scope and non-goals · [x] small (INVEST) · [x] spec linked or not needed · [x] risks (security/money/data/privacy) noted · [x] open questions resolved

## Notes / risks / links

- Neon free gives 100 CU-hours a month and suspends compute after 5 idle minutes. Anything that queries the database every few minutes (health checks, frequent cron) keeps it awake and can exhaust the month, which stops the database until the next cycle. Hence the database-free health route and 30-minute job schedule.
- Render free sleeps after 15 minutes without traffic; a cron-job.org ping to `/api/health/live` every 10 minutes keeps it awake (one service fits the 750 free hours a month).
- Resend free: 100 emails a day, 3,000 a month. More than ~100 signups a day needs a paid plan.
- When moving to paid hosting, run the cron jobs at the intervals in DEPLOYMENT.md "Scheduled jobs".
