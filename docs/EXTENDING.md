# Extension points

This release is **Prelims-only**. The core was designed so the following can be added without restructuring tests, enrollment or payments.

## Future Mains release

On hold until Prelims 2027 work is done (WI-020). The app shows only a "coming soon" card (`src/components/MainsComingSoonCard.tsx`).

- `ExamStage` enum already has `MAINS` (unused). `Subject.stage` and `TestSeries.stage` default to `PRELIMS`; the catalogue filters on `stage: "PRELIMS"`.
- `QuestionType` currently has `MCQ_SINGLE`. Add `DESCRIPTIVE` with a new answer table (e.g. `DescriptiveAnswer { attemptId, questionId, text | fileKey, evaluatorId, marks }`) and an evaluation workflow. Snapshots carry `schema: 1`; introduce `schema: 2` with typed questions and keep the v1 reader for historical attempts.
- Scoring is a pure function (`src/server/tests/scoring.ts`); add a strategy per question type.

## Coaching materials, downloadable resources, video lectures

- `Product` is the sellable unit and `ProductKind` currently has `TEST_SERIES`. Add `STUDY_MATERIAL`, `VIDEO_COURSE`, etc. `Order`, `Payment`, `Refund` and `Enrollment` reference `Product`, so checkout, verification, refunds, receipts and access management work unchanged.
- Add a content model per kind (e.g. `Resource { productId, kind: PDF|VIDEO, storageKey, durationSec }`) and an access check that reuses `hasActiveEnrollment(userId, productId)`.
- Store files in object storage (S3/GCS) and serve them via short-lived signed URLs after the enrollment check; stream video through a dedicated provider (e.g. Mux/Cloudflare Stream) with signed playback tokens.
- Announcements already support targeting by `productId`.

## More test series

- Create series and tests in `/admin/series` and `/admin/tests`; price is per product. Reuse `ExamPattern` (questions, timing, marks, negative marking, subject blueprint) for full/half-length tests.
- Bulk-load questions with CSV import (`/admin/questions/import`).
- Study schedules can be linked to a series; enrolled students are auto-subscribed.

## Another payment provider

Implement `PaymentProvider` (`src/server/payments/provider.ts`): create order, checkout config, signature verification, fetch payment, list order payments, parse webhook, refund. Register it in `src/server/payments/index.ts` and allow its domains in the CSP.

## Notifications

`Notification` (in-app) and `EmailOutbox` (email) are generic. Add channels (SMS/WhatsApp/push) by adding an outbox consumer; keep the `dedupeKey` pattern for idempotency.
