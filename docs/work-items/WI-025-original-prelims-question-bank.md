# WI-025: Build an original Prelims 2027 question bank, starting with a reviewed pilot batch

- Status: In progress
- Type: Chore
- Priority: P1
- Specs: SPEC-005
- ADRs: —
- Created: 2026-12-04
- PR: —

## Problem / value

The seeded questions are samples (WI-005). A premium test series needs a large bank of original, accurate questions in the current UPSC style, with explanations a student can trust and check.

## Scope

**In:** sourcing rules, a GS Paper I blueprint and a reviewer checklist (`content/prelims-2027/README.md`). A 25-question static pilot batch for the maintainer to review for style, difficulty and accuracy. Then batches towards full-length GS Paper I mocks, including current affairs verified against primary sources.

**Out (non-goals):** CSAT and Hindi versions (later work items); publishing to a paid test without expert review (WI-005); notes (WI-024 is the placeholder).

## Acceptance criteria

- [x] Pilot batch passes the app's CSV importer dry run (25 of 25 valid, nothing written).
- [x] Pilot answer key balanced: A 6, B 7, C 7, D 5.
- [x] Pilot batch passes the originality check against the knowledge-base text. On 2026-12-04, all 450 extracted files were checked, ignoring standard UPSC option wording. The only shared 8-word sequences are constitutional or statutory text (Articles 110 and 280, the RBI Act, the Wild Life Act, the PESA title) and `Source:` citations. Three phrases that matched coaching wording were reworded.
- [ ] The maintainer approves the pilot's style and difficulty before batches are scaled up.

## Notes / risks / links

- **Accuracy:** the questions were written and cross-checked against the cited sources by an AI agent. A subject expert still has to review them before any paid test uses them.
- **Copyright:** much of the knowledge base is coaching institutes' test material. It is used only to map coverage; questions are written from primary sources (README, "Sourcing rules").
- **Pattern evidence:** analyses of the 2026 paper (Drishti IAS, LotusArise, EKAM IAS) agree it was statement-heavy and more current-affairs-linked, with History & Culture largest at about 20 questions. Their subject counts differ by how they classify questions.
- **Knowledge base:** 451 files, of which 450 PDFs were extracted to text. About 15 are scanned images with no text layer, mostly Mains GS4 papers and topper copies, which are irrelevant to Prelims. The zipped Vision GS Tests 1–23 were not opened; the same tests appear as separate PDFs.
