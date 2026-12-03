# UPSC Test Series — *UPSC Test Series 2027*

A full-stack test-series platform for **UPSC Civil Services (Prelims)**: 65 tests across 11 series (section-wise, half-length and full-length GS Paper I and CSAT mocks), timed and practice exams with tab-switch termination, server-side scoring with negative marking, leaderboards, streaks, a student analysis board, a syllabus-based study plan with reminders, paid enrollment through a pluggable payment provider, and a role-based admin portal.

> All seeded questions are **original sample content** written for this project (`Question.isSample = true`). Replace or extend them through the admin portal or bulk CSV import before launch.

## Stack (and why)

The workspace was empty, so a mainstream, well-supported stack was chosen:

| Layer | Choice | Why |
| --- | --- | --- |
| Web + API | **Next.js 16** (App Router, Turbopack, React 19, TypeScript strict) | One deployable for SSR pages, server actions and REST route handlers |
| Database | **PostgreSQL 16** + **Prisma 7** (node-postgres driver adapter) | Relational integrity, versioned migrations, typed queries |
| Auth | Custom DB sessions (hashed opaque tokens, httpOnly SameSite cookies), **argon2id** | No third-party dependency; full control of verification/reset/deletion flows |
| Validation | **Zod** | Shared schemas for actions and APIs, field-level error messages |
| Styling | **Tailwind CSS v4** | Fast, accessible, responsive UI without a component framework |
| Email | **Nodemailer** (SMTP) + transactional outbox | Provider-agnostic; retries; idempotent |
| Payments | Provider interface with **Razorpay** and a signed **sandbox** simulator | Server-side verification, webhooks, refunds |
| Tests | **Vitest** (unit + integration against real Postgres, jsdom for the exam guard) | Fast and deterministic |

## Quick start (local)

Prerequisites: Node.js ≥ 20.18, Docker (for PostgreSQL + Mailpit).

```bash
cp .env.example .env            # then set SESSION_SECRET, CRON_SECRET, SANDBOX_PAYMENT_SECRET
docker compose up -d            # Postgres on :5433, Mailpit (SMTP :1025, inbox UI http://localhost:8025)
npm ci                          # also generates the Prisma client into src/generated (postinstall)
npx prisma migrate deploy       # or `npm run db:migrate` (+ `npx prisma generate`) while developing the schema
npm run db:seed                 # syllabus, 294 original questions, 65 tests, study plan, demo users
npm run dev                     # http://localhost:3000
```

### Demo accounts (created by the seed only when `NODE_ENV !== "production"`)

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@example.com` (or `SEED_ADMIN_EMAIL`) | `SEED_ADMIN_PASSWORD` (default `ChangeMe!Admin2027`) |
| Editor | `editor@example.com` | `Editor@2027demo` |
| Support | `support@example.com` | `Support@2027demo` |
| Student (with attempts, streaks, enrollments) | `student@example.com` | `Student@2027demo` |

Emails (verification, reset, receipts, reminders) are delivered to Mailpit at <http://localhost:8025>. Payments use the **sandbox** provider: the checkout page shows "Simulate success / pending / failure" buttons that go through the same signature + server verification path as a real gateway.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` / `build` / `start` | Develop / production build / serve |
| `npm run typecheck` · `lint` · `format` · `format:check` | Quality gates |
| `npm test` | Unit + integration tests (uses `TEST_DATABASE_URL`, default database `upsc_test` on the compose Postgres) |
| `npm run check` | All of the above in one go |
| `npm run db:migrate` · `db:deploy` · `db:seed` | Schema migrations (dev / deploy) and seed. Prisma 7 no longer auto-generates or auto-seeds after `migrate dev`/`reset`: run `npx prisma generate` / `npm run db:seed` yourself |
| `npm run jobs:reminders` · `jobs:outbox` · `tsx scripts/run-job.ts <job>` | Run background jobs manually |

Background jobs (`reminders`, `outbox`, `reconcile-payments`, `finalize-attempts`, `notebook-sync`, `cleanup`) are exposed as `POST /api/cron/:job` with `Authorization: Bearer $CRON_SECRET` — see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Feature map

- **Catalogue** `/series`: cards show title, format, subjects/topics, number of tests, duration, difficulty, availability, price/free label, features and an action button; search + filters for subject, topic, format, difficulty, free/paid and availability.
- **Exam** `/tests/:id` → `/attempts/:id`: instructions, integrity policy + explicit consent, timed or practice mode, countdown (server deadline), palette navigation, answer/clear/mark-for-review, autosave every 5 s, previous/next, in-page submit confirmation, copy/selection/print deterrents, **immediate termination + auto-submit when the page is hidden or focus leaves the window** (timed mode), all events logged.
- **Results** `/results/:id`: score, accuracy, time, attempted/unanswered, correct/incorrect, explanations and answer key (released only after submission), subject/topic breakdown, rank.
- **Mistake notebook** `/notebook`: wrong, skipped and bookmarked questions from submitted tests, retried one at a time with server-checked answers and mastered status.
- **Study plan** `/study-plan`: syllabus timeline with study windows, test dates, recommended tests, topic status, progress, overdue and "next up"; configurable email + in-app reminders.
- **Dashboard, analytics, leaderboards, streaks, orders/receipts, profile/privacy/account deletion, support, notifications.**
- **Admin** `/admin`: users & roles, enrollments, series & pricing, tests (sections, questions, preview, review → publish/schedule/unpublish/archive, versions), question bank with revisions, CSV import (row-level error report) / export, orders & refunds, announcements, support queue, study schedules, leaderboard rules, settings (reminders, exam rules, exam patterns), reports, audit log.

## Project layout

```
prisma/            schema.prisma, migrations/, seed.ts, seed-data/ (original questions + catalogue)
src/server/        env, db, auth (sessions, permissions), services/ (domain logic), payments/, email/, tests/ (scoring, ranking, streaks)
src/app/(site)/    public + student pages        src/app/(exam)/  distraction-free exam UI
src/app/admin/     admin portal                  src/app/api/     REST endpoints (attempts, payments, cron, health)
src/components/    UI kit, forms, exam client + integrity guard
tests/             unit/ and integration/ suites
docs/              API, deployment & production checklist, security, extending
```

## How we work (spec-driven development)

Changes follow **work item → spec → plan → tasks → implement → verify**, with review gates between steps. Decisions are recorded as ADRs, and when guidance conflicts, the latest decision wins and the older artifact is superseded.

- [docs/process/WORKFLOW.md](docs/process/WORKFLOW.md): the lifecycle, Definition of Ready and Done, and when a spec or ADR is needed
- [docs/process/PRINCIPLES.md](docs/process/PRINCIPLES.md): engineering principles and their checks, with research sources
- [docs/work-items/BACKLOG.md](docs/work-items/BACKLOG.md): the prioritised work items
- [docs/specs/](docs/specs/README.md): behaviour specs with Given/When/Then acceptance criteria
- [docs/adr/](docs/adr/README.md): architecture decision records
- [AGENTS.md](AGENTS.md) (imported by `CLAUDE.md`) and [docs/memory/](docs/memory/README.md): project memory for contributors and AI agents

`npm run docs:check` validates all of this, and runs in CI and inside `npm run check`.

## Documentation

- [docs/API.md](docs/API.md) — REST endpoints and server actions
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — deployment, email/payment provider setup and the **production-readiness checklist**
- [docs/SECURITY.md](docs/SECURITY.md) — security model, exam-integrity limitations, data minimisation
- [docs/EXTENDING.md](docs/EXTENDING.md) — extension points for Mains, materials, videos and more series

## What still needs external setup

The app runs end-to-end locally with the sandbox payment provider and Mailpit. Production needs **real credentials and configuration** that are not (and must not be) in this repository: a domain with HTTPS, a managed PostgreSQL with backups, an SMTP provider with SPF/DKIM, Razorpay live keys + webhook secret, a scheduler for the cron endpoints, and monitoring. The Razorpay integration is implemented against Razorpay's documented API but **has not been exercised against Razorpay's servers** in this environment — run it in Razorpay test mode before going live. See the checklist in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
