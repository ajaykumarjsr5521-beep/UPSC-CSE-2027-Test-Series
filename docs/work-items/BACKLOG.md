# Backlog

Ordered by priority, then by ID. Every work item file in this folder must appear here (`npm run docs:check` enforces this). Process: [WORKFLOW.md](../process/WORKFLOW.md) · template: [_template.md](_template.md).

**Statuses:** Proposed → Ready (meets the Definition of Ready) → In progress → In review → Done | Dropped.
**Priorities:** P0 blocks go-live · P1 next · P2 soon · P3 later.

## Open

**Current focus (maintainer, 2026-12-03):** application development. Deployment work (choosing a host, connecting logs and alerts for WI-002, WI-003, WI-006) is deferred; priorities below still apply before go-live.

| ID | Title | Type | Priority | Status | Specs / ADRs |
| --- | --- | --- | --- | --- | --- |
| [WI-029](WI-029-free-tier-deploy-render-neon.md) | Go live on free hosting (Render + Neon) with payments switched off | Ops | P0 | In review | SPEC-003, ADR-0007, ADR-0008 |
| [WI-001](WI-001-verify-razorpay-in-test-mode.md) | Verify the Razorpay adapter end to end in Razorpay test mode | Ops | P0 | Proposed | SPEC-003, ADR-0007 |
| [WI-002](WI-002-error-tracking-logging-and-alerts.md) | Error tracking, structured logs and production alerts | Ops | P1 | In progress | ADR-0014 |
| [WI-003](WI-003-backup-and-restore-drill.md) | Backups, point-in-time recovery and a documented restore drill | Ops | P1 | Proposed | ADR-0003 |
| [WI-004](WI-004-legal-review-of-policies.md) | Owner review of terms, privacy, refund and integrity policies (no lawyer or CA) | Chore | P1 | In progress | ADR-0010 |
| [WI-022](WI-022-self-managed-policies-and-consent.md) | Plain-language policies, proof of consent, 18+ and fuller deletion | Feature | P1 | In review | SPEC-004, ADR-0008 |
| [WI-005](WI-005-replace-sample-question-content.md) | Replace or review the sample question bank before launch | Chore | P1 | Proposed | — |
| [WI-018](WI-018-mistake-notebook.md) | Let students retry the questions they got wrong, skipped or bookmarked | Feature | P1 | In review | SPEC-007, ADR-0005, ADR-0015 |
| [WI-025](WI-025-original-prelims-question-bank.md) | Build an original Prelims 2027 test series (GS Paper I mocks first) | Chore | P1 | In progress | SPEC-005 |
| [WI-023](WI-023-custom-practice-quizzes.md) | Let students build practice quizzes by subject, topic and difficulty | Feature | P1 | Proposed | SPEC-008, ADR-0005 |
| [WI-006](WI-006-load-test-exam-start-and-autosave.md) | Load-test a full-length mock start and autosave burst | Spike | P2 | Proposed | SPEC-001, ADR-0011 |
| [WI-026](WI-026-arjuna-brand-name-and-logo.md) | Rename the product to Arjuna Test Series and add its logo | Chore | P2 | In review | — |
| [WI-019](WI-019-mains-coming-soon-card.md) | Show a "coming soon" card for Mains | Feature | P2 | In review | — |
| [WI-024](WI-024-notes-coming-soon-card.md) | Show a "coming soon" card for Prelims notes | Feature | P2 | In review | — |
| [WI-014](WI-014-friendlier-validation-messages.md) | Friendlier validation messages on forms | Feature | P3 | In review | SPEC-004 |
| [WI-015](WI-015-make-exam-client-react-compiler-safe.md) | Make the exam client React-Compiler-safe, behind component tests | Chore | P3 | Proposed | SPEC-001, ADR-0010 |
| [WI-020](WI-020-mains-answer-writing.md) | Mains answer writing and evaluation (on hold: Prelims 2027 first) | Feature | P3 | Proposed | — |
| [WI-008](WI-008-baseline-specs-for-remaining-areas.md) | Baseline specs for the areas not yet specified | Docs | P3 | In progress | ADR-0012 |

## Done

| ID | Title | Completed |
| --- | --- | --- |
| [WI-038](WI-038-verify-email-banner-and-email-link.md) | Verification banner goes away after verifying; email shows only the button | 2026-12-06 |
| [WI-037](WI-037-dark-mode.md) | Dark mode with a System / Light / Dark switch | 2026-12-05 |
| [WI-036](WI-036-ui-polish-prices-names-contrast.md) | UI polish: whole-rupee prices, consistent names, readable grey text, smaller Notes card | 2026-12-05 |
| [WI-035](WI-035-dashboard-next-up-and-clearer-results.md) | Dashboard "Next up" card and clearer results with a cut-off line | 2026-12-05 |
| [WI-034](WI-034-page-shaped-loading-placeholders.md) | Page-shaped loading placeholders, including the exam screen | 2026-12-05 |
| [WI-033](WI-033-exam-screen-on-phones.md) | Make the exam screen work on phones, with keyboard shortcuts on desktop | 2026-12-05 |
| [WI-032](WI-032-phone-navigation-and-shorter-test-page.md) | Phone navigation, current-page highlight and a shorter test page | 2026-12-05 |
| [WI-031](WI-031-keep-admins-signed-in.md) | Keep admins signed in | 2026-12-05 |
| [WI-030](WI-030-exam-in-full-screen.md) | Run the exam in full screen | 2026-12-05 |
| [WI-027](WI-027-course-style-series-catalogue.md) | Course-style layout for the test series catalogue | 2026-12-04 |
| [WI-028](WI-028-original-price-struck-through.md) | Show an original price struck through beside the price | 2026-12-04 |
| [WI-000](WI-000-adopt-spec-driven-development.md) | Adopt spec-driven development, ADRs, work items and project memory | 2026-12-02 |
| [WI-009](WI-009-move-direct-prisma-access-out-of-app-layer.md) | Move direct Prisma access out of `src/app` and enforce layering with ESLint | 2026-12-02 |
| [WI-007](WI-007-dependency-and-supply-chain-hygiene.md) | Automated dependency updates and vulnerability checks | 2026-12-02 |
| [WI-010](WI-010-upgrade-nodemailer-to-v10.md) | Upgrade nodemailer 7 → 10 to fix high-severity advisories | 2026-12-02 |
| [WI-011](WI-011-migrate-zod-3-to-4.md) | Migrate zod 3 → 4 (fixes GHSA-mrhx-c7xc-m3w5) | 2026-12-02 |
| [WI-012](WI-012-upgrade-next-15-to-16.md) | Upgrade Next.js 15 → 16 (fixes bundled postcss advisories) | 2026-12-02 |
| [WI-013](WI-013-upgrade-prisma-6-to-7.md) | Upgrade Prisma 6 → 7 (fixes deepmerge-ts and effect advisories) | 2026-12-02 |
| [WI-016](WI-016-fast-reliable-test-db-reset.md) | Make the test database reset fast and reliable | 2026-12-02 |
| [WI-017](WI-017-upgrade-vitest-to-fix-tinypool-advisories.md) | Upgrade Vitest to fix the tinypool and mocker advisories | 2026-12-04 |
| [WI-021](WI-021-not-found-page-markup-and-favicon.md) | Fix the nested main element on "Page not found" and add a favicon | 2026-12-04 |
