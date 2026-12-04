# Deployment & production readiness

## Build & run

The app is a single Next.js server (`output: "standalone"`) plus PostgreSQL.

- **Container:** `docker build -t upsc-test-series .` — the image runs `prisma migrate deploy` then `node server.js`. See `docker-compose.prod.yml` for a single-host example (app + Postgres + a cron sidecar). Put a TLS-terminating proxy (Caddy, Nginx, or a cloud load balancer) in front.
- **PaaS / VM:** `npm ci && npx prisma migrate deploy && npm run build && npm start`.
- **Horizontal scaling:** sessions, rate limits, webhook de-duplication and the email outbox live in PostgreSQL, so multiple instances are safe. Run `prisma migrate deploy` once per release (not from every replica).
- **Seeding production:** set `NODE_ENV=production`, `SEED_ADMIN_EMAIL` and a strong `SEED_ADMIN_PASSWORD` (≥ 12 chars) and run `npm run db:seed` once. In production the seed creates the syllabus, the sample catalogue and the admin only — no demo users. Unpublish or archive the sample tests if you do not want to sell them.

## Environment

Copy `.env.example`. All secrets must come from your platform's secret store — never commit them.

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | yes | Use TLS for managed Postgres. **The node-postgres driver (Prisma 7, ADR-0013) verifies the server certificate for `sslmode=require`.** If your provider uses a private CA, trust it with `NODE_EXTRA_CA_CERTS=/path/ca.pem` (or `sslrootcert=` in the URL). Don't disable verification. |
| `DATABASE_POOL_MAX` | no | Connections per app instance (default 10). Keep instances × this below the database's connection limit. The `?connection_limit=` URL parameter no longer applies. |
| `APP_URL` | yes | Public HTTPS origin, used in emails, CSRF origin checks and callbacks |
| `SESSION_SECRET` | yes | ≥ 32 random bytes |
| `CRON_SECRET` | yes | Bearer token for `/api/cron/*` |
| `EMAIL_TRANSPORT`, `SMTP_*`, `EMAIL_FROM` | yes | SMTP provider credentials, or `EMAIL_TRANSPORT=resend` + `RESEND_API_KEY` where the host blocks SMTP |
| `PAYMENT_PROVIDER` | yes | `razorpay` in production, or `none` to run with paid enrollment off (`sandbox` is refused when `NODE_ENV=production`) |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | yes | From the Razorpay dashboard |
| `INVOICE_SELLER_NAME`, `INVOICE_SELLER_ADDRESS`, `INVOICE_SELLER_GSTIN` | yes | Printed on receipts and, except the GSTIN, on the terms and privacy pages. An individual seller uses their legal name |
| `CONTACT_EMAIL`, `CONTACT_PHONE`, `GRIEVANCE_NAME` | yes | Contact and complaints details on the terms and privacy pages. Each is hidden when unset |

## Free tier: Render + Neon + Resend + cron-job.org (WI-029)

₹0 hosting for a soft launch with free tests only. Limits: Render free sleeps after 15 idle minutes and has 0.1 CPU / 512 MB; Neon free has 100 CU-hours a month and 1 GB; Resend free sends 100 emails a day. Move to paid plans before heavy traffic.

1. **Neon** (neon.com): create a project in **AWS Asia Pacific (Singapore)**, Postgres 16+. In the compute settings set the size to a fixed **0.25 CU** (autoscaling spends CU-hours faster). Copy the **direct** connection string (host without `-pooler`), ending `?sslmode=require`. Neon's certificate is publicly trusted, so no CA setup is needed.
2. **Resend** (resend.com): add your domain and publish the DNS records it shows (SPF, DKIM; add a DMARC record too). Create an API key with sending access. Until the domain is verified, Resend only delivers to your own address.
3. **Render** (render.com): New → **Blueprint** → this repository. `render.yaml` creates the web service; fill in the `sync: false` values (`APP_URL` = `https://<service>.onrender.com`, the Neon `DATABASE_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, seller and contact details). The container runs `prisma migrate deploy` on every start.
4. **Seed once**, from your machine: `NODE_ENV=production DATABASE_URL="<neon url>" SEED_ADMIN_EMAIL=… SEED_ADMIN_PASSWORD=… npm run db:seed`. Then sign in at `/login`, change the password, and in `/admin/series` unpublish or archive what you do not want to show.
5. **cron-job.org** (free): create these jobs. The DB jobs use method **POST** with header `Authorization: Bearer <CRON_SECRET>` (copy the generated value from Render → Environment).

| Job | URL | Schedule |
| --- | --- | --- |
| Keep awake (no DB) | `GET https://<app>/api/health/live` | every 10 minutes |
| `outbox`, `finalize-attempts`, `reminders`, `notebook-sync` | `POST https://<app>/api/cron/<job>` | every 30 minutes, all at :00 and :30 so the database wakes once |
| `cleanup` | `POST https://<app>/api/cron/cleanup` | daily, 03:00 |

`reconcile-payments` is not needed while `PAYMENT_PROVIDER=none`. Do not point an uptime monitor at `/api/health` (it queries the database and keeps Neon awake); use `/api/health/live`. Emails are sent during the request that triggers them, so the 30-minute `outbox` run only retries failures.

6. **Custom domain** (optional): Render → Settings → Custom Domains, add the DNS record, then set `APP_URL` to the new HTTPS origin and redeploy.

## Email provider setup

Any SMTP provider works (Amazon SES, Postmark, SendGrid, Mailgun, Zoho, …):

1. Verify the sending domain; publish **SPF**, **DKIM** and a **DMARC** policy.
2. Set `SMTP_HOST`, `SMTP_PORT` (587 STARTTLS or 465 with `SMTP_SECURE=true`), `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`.
3. Schedule `POST /api/cron/outbox` every minute. Emails are also sent immediately after the triggering request; the job retries failures (exponential backoff, 6 attempts) and clears delivered payloads so single-use links are not retained.
4. Templates: verification, password reset, enrollment confirmed, payment failed, refund initiated/processed, scheduled-test reminder, account deletion (`src/server/email/templates.ts`).

## Payment provider setup (Razorpay)

1. Create a Razorpay account and complete KYC. Start with **Test Mode** keys (`rzp_test_…`).
2. Set `PAYMENT_PROVIDER=razorpay`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`.
3. Dashboard → Webhooks → add `https://<your-domain>/api/payments/webhook/razorpay` with a strong secret (`RAZORPAY_WEBHOOK_SECRET`) and events `payment.captured`, `payment.authorized`, `payment.failed`, `refund.processed`, `refund.failed`.
4. Enable automatic capture (orders are created with `payment_capture: 1`).
5. Schedule `POST /api/cron/reconcile-payments` every 15 minutes to resolve pending orders and lost callbacks.
6. Test end to end in Test Mode: success, failure, closing the checkout, duplicate webhook deliveries, and a refund. Then switch to live keys.
7. The CSP in `next.config.ts` allows `checkout.razorpay.com` / `api.razorpay.com`. Update it if you add another provider.

> The Razorpay adapter (`src/server/payments/razorpay.ts`) is written against Razorpay's documented Orders/Payments/Refunds APIs and signature scheme. It is covered indirectly by the provider-agnostic tests (which use the sandbox provider), **but it has not been exercised against Razorpay's servers here.** Treat step 6 as mandatory.

## Scheduled jobs

| Job | Suggested schedule |
| --- | --- |
| `outbox` | every minute |
| `finalize-attempts` | every minute |
| `notebook-sync` | every 15 minutes. After first deploying the mistake notebook, run it until it returns `scanned: 0` |
| `reminders` | every 15 minutes |
| `reconcile-payments` | every 15 minutes |
| `cleanup` | daily. Also removes addresses from emails older than 90 days, as the privacy policy promises |

`curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://<domain>/api/cron/<job>` — use your platform's scheduler, a Kubernetes CronJob, or the `cron` sidecar in `docker-compose.prod.yml`.

## Logs and alerts

The app writes one scrubbed JSON object per line to stdout/stderr, with `time`, `level` and `event` (ADR-0014). Send container logs to your platform's log service and create these alerts. Thresholds are starting points; tune them to your traffic.

| Alert | Source | Starting condition |
| --- | --- | --- |
| Server errors | `event` = `error.unexpected` or `error.request` | > 5 in 5 min |
| 5xx rate | Load balancer / proxy metrics | > 1 % for 5 min |
| p95 latency | Load balancer / proxy metrics | > 1 s for 10 min |
| DB CPU, connections, storage | Database provider metrics | > 80 % for 10 min |
| Database unreachable | `event` = `health.db_unreachable`, or the `/api/health` uptime check | 2 in a row |
| Webhook failed | `error.unexpected` with `context` = `api.payments.webhook` | any |
| Webhook rejected (bad signature or body) | `payments.webhook_rejected` | > 3 in 15 min (check `RAZORPAY_WEBHOOK_SECRET`) |
| Email gave up after 6 attempts | `email.outbox_failed` | any |
| Cron job failed | `cron.failed` (cause: `error.unexpected` with `context` = `cron.<job>`) | any |
| Cron credentials or job name rejected | `cron.rejected` | > 3 in 15 min |
| Cron job not running | no `cron.completed` for a `job` | 3 missed runs of its schedule |
| Tab-switch termination spike | `exam.terminated` | > 3× the usual rate for that `testId` |

Event names are an interface: `tests/integration/log-events.test.ts` pins most of them. Next.js also prints uncaught errors as plain text, so expect some non-JSON lines. Streamed pages can return HTTP 200 and still fail (seen with the database down), so do not rely on the 5xx rate alone: alert on `error.request` too.

## Production-readiness checklist

**Domain & HTTPS**
- [ ] Domain configured; TLS certificate with auto-renewal; HTTP → HTTPS redirect.
- [ ] `APP_URL` is the HTTPS origin; HSTS header (already set by the app) acceptable for your domain and subdomains.
- [ ] Reverse proxy forwards `X-Forwarded-For` (used for rate limiting) and strips client-supplied values.

**Database**
- [ ] Managed PostgreSQL 15+ with TLS, private networking, least-privilege app user (no superuser).
- [ ] `prisma migrate deploy` in the release pipeline; migrations reviewed before merge.
- [ ] Connection limits sized for instances × `DATABASE_POOL_MAX` (default 10), or a pooler (PgBouncer in transaction mode).
- [ ] TLS to the database verifies the server certificate (provider CA trusted via `NODE_EXTRA_CA_CERTS` if it is private).

**Backups & recovery**
- [ ] Automated daily backups + point-in-time recovery (WAL) with ≥ 14 days retention; backups encrypted and stored in a separate account/region.
- [ ] Restore drill performed and documented (target RPO ≤ 15 min, RTO ≤ 1 h).
- [ ] Runbook for: failed migration (restore + redeploy previous image), provider outage (orders stay PENDING; reconcile job resolves them), email outage (outbox retries; re-run `outbox`).

**Email**
- [ ] SMTP credentials set; SPF/DKIM/DMARC pass; bounce/complaint handling configured at the provider.
- [ ] Outbox job scheduled; alert on `EmailOutbox.status = FAILED` growth.

**Payments**
- [ ] Razorpay live keys + webhook secret set; webhook URL reachable; test-mode run completed (see above).
- [ ] Reconcile job scheduled; finance reviews `/admin` reports and refunds; GST/invoice details (`INVOICE_SELLER_*`) verified by an accountant.
- [ ] Owner has read `/terms`, `/privacy` and `/integrity-policy`, and set the seller and contact variables (WI-004; no counsel review, by decision).

**Secrets**
- [ ] All secrets in a secret manager; none in the repo, images or logs; rotation procedure documented (rotating `SESSION_SECRET` is safe — sessions are DB-backed).
- [ ] `SEED_ADMIN_PASSWORD` changed after first login; admin accounts use unique strong passwords.

**Monitoring & logging**
- [ ] Uptime check on `/api/health`; container health check enabled.
- [ ] Error tracking (e.g. Sentry) and log aggregation; logs are structured JSON and contain no passwords, tokens or card data.
- [ ] Alerts: 5xx rate, p95 latency, DB CPU/connections/storage, failed webhooks (non-2xx), FAILED outbox rows, cron job failures, unusual `TAB_SWITCH` termination spikes.

**Security & operations**
- [ ] `npm audit` / Dependabot enabled; base image patched regularly.
- [ ] Admin roles reviewed (least privilege); audit log (`/admin/audit`) reviewed periodically.
- [ ] Content: replace or review the original sample questions; set real prices in `/admin/series`; configure leaderboard rules and reminder defaults.
- [ ] Load test a full-length mock start/autosave burst at your expected concurrency.
