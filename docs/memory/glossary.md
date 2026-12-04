# Glossary

| Term | Meaning |
| --- | --- |
| UPSC CSE Prelims | Union Public Service Commission Civil Services Examination, preliminary stage: GS Paper I (scored) and CSAT / Paper II (qualifying). |
| GS | General Studies (Paper I). Marking +2 / −0.66 per question. |
| CSAT | Civil Services Aptitude Test (Paper II). Marking +2.5 / −0.83 per question. |
| Mains | Descriptive second stage. Not supported yet (`ExamStage.MAINS` is unused; see `docs/EXTENDING.md`). |
| Series (`TestSeries`) | A sellable bundle of tests, backed by a `Product` with a `pricePaise`. |
| Test / `TestVersion` | A test definition and its immutable published snapshot. Attempts bind to a version (ADR-0005). |
| `ExamPattern` | Reusable blueprint: question count, timing, marks, negative marks, subject mix. |
| Attempt mode | `TIMED` (ranked, integrity enforced) or `PRACTICE` (unranked, events only logged). |
| Submit reason | `USER`, `TIME_UP`, `TAB_SWITCH` (integrity termination) or `ADMIN`. |
| Tab-switch policy | `TERMINATE` (first hidden or blur event ends a TIMED attempt) or `LOG_ONLY`. |
| Rankable attempt | A student's first TIMED attempt on a test. Only these appear on leaderboards. |
| X100 | Integer hundredths, used for marks (e.g. `scoreX100 = 13234` means 132.34). |
| Paise | Integer minor unit of INR, used for money (`amountPaise = 49900` means ₹499.00). |
| Mistake notebook | A student's wrong, skipped and bookmarked questions (`StudentQuestion`, SPEC-007). **Active** = to revise; **Mastered** = last retry was correct. |
| Outbox | `EmailOutbox` table: emails queued transactionally and sent by the `outbox` job (ADR-0008). |
| Reconcile | `reconcile-payments` job: resolves `CREATED`/`PENDING` orders with the provider. |
| WI / SPEC / ADR | Work item / specification / architecture decision record (see `docs/process/WORKFLOW.md`). |
| AC / FR | Acceptance criterion / functional requirement inside a spec. |
| DoR / DoD | Definition of Ready / Definition of Done (see `docs/process/WORKFLOW.md`). |
