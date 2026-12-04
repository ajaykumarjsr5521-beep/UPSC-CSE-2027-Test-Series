# WI-025: Build an original Prelims 2027 test series (GS Paper I mocks first)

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

**In:** sourcing rules, a GS Paper I blueprint, a series plan and a reviewer checklist (`content/prelims-2027/README.md`). Full-length GS Paper I mocks built in batches of 25, including current affairs verified against primary sources and Prelims angles drawn from past Mains themes.

**Out (non-goals):** CSAT and Hindi versions (later work items); publishing to a paid test without expert review (WI-005); notes (WI-024 is the placeholder).

## Acceptance criteria

- [x] Pilot batch passes the app's CSV importer dry run (25 of 25 valid, nothing written).
- [x] Pilot answer key balanced: A 6, B 7, C 7, D 5.
- [x] Pilot batch passes the originality check against the knowledge-base text. On 2026-12-04, all 450 extracted files were checked, ignoring standard UPSC option wording. The only shared 8-word sequences are constitutional or statutory text (Articles 110 and 280, the RBI Act, the Wild Life Act, the PESA title) and `Source:` citations. Three phrases that matched coaching wording were reworded.
- [x] The maintainer approved the pilot's style on 2026-12-04 and asked for the test series, using Mains material and the zipped tests as well.
- [x] GS Paper I Mock 1 complete: 100 questions (`content/prelims-2027/gs1-mock-01.csv`). Importer dry run 100 of 100 valid. Answer key A 26, B 25, C 27, D 22, longest run 3. Every batch passed the originality check against 474 knowledge-base texts (the 450 PDFs plus the 24 PDFs in the zip). Current-affairs facts were checked against official sources on 2026-12-04.
- [ ] Subject-expert review of Mock 1 (reviewer sheet `gs1-mock-01.md`) before it is published in a paid series.
- [x] GS Paper I Mock 2 complete (harder): 100 questions (`content/prelims-2027/gs1-mock-02.csv`), with 26 Hard, 67 Medium and 7 Easy. Importer dry run 100 of 100 valid. Answer key A 25, B 25, C 25, D 25, longest run 3. No topic repeats Mock 1. Every batch passed the originality check against the 474 knowledge-base texts. The remaining shared sequences are constitutional or treaty wording, official names (CITES, BBNJ, OPHI) and the G7 member list; one Indus Waters statement and one plastics-treaty statement were reworded. Current-affairs facts (Supreme Court opinion on the Governor's assent, the Waqf interim order, CJI Surya Kant, the GDP and CPI base revisions, Budget 2026-27, PM-DDKY, the Pulses Mission, WTO MC14, the BBNJ Agreement, the ICJ climate opinion, CITES CoP20, the IUCN Congress, plastics INC-5.2, the 2025 and 2026 Nobel prizes, the WHO Pandemic Agreement, Vikram 3201, Gaganyaan G1, the Indus Waters Treaty, ASEAN and Timor-Leste, India–UK CETA, the India–EU FTA and CBAM) were checked on 2026-12-04.
- [ ] Subject-expert review of Mock 2 (reviewer sheet `gs1-mock-02.md`).
- [x] GS Paper I Mock 3 complete: 100 questions (`content/prelims-2027/gs1-mock-03.csv`), static-leaning, with 13 Hard, 72 Medium and 15 Easy. Importer dry run 100 of 100 valid. Answer key A 25, B 25, C 25, D 25, longest run 3. Every batch passed the originality check against the 474 knowledge-base texts; the remaining shared sequences are constitutional text (article titles, Schedule titles) and official names. It was also checked against Mocks 1 and 2: four questions or statements that repeated an earlier fact were replaced (deficit definitions, mRNA vaccines, the G20 presidency and Article 40). Current-affairs facts were checked on 2026-12-04: the 130th Amendment Bill, the DPDP Rules, women's reservation, the Eighth Pay Commission, 100 per cent insurance FDI, UPS, Budget 2025-26, NDC 2031–35, the Cold Desert Biosphere Reserve, tiger estimation 2022, the SHANTI Act, LVM3-M6, the WHO elimination validations, ONOS, the IndiaAI Mission, the Bharatiya Antariksh Station, UN Secretary-General selection, the 2030 Commonwealth Games, the UNGA presidency, the Kailash Mansarovar Yatra, PM Surya Ghar, Chagos and the Maratha Military Landscapes.
- [ ] Subject-expert review of Mock 3 (reviewer sheet `gs1-mock-03.md`).
- [x] GS Paper I Mock 4 complete: 100 questions (`content/prelims-2027/gs1-mock-04.csv`), static-leaning, which completes the Phase 1 mocks. It has 8 Hard, 78 Medium and 14 Easy questions. Importer dry run 100 of 100 valid. Answer key A 25, B 25, C 25, D 25, longest run 3. Every batch passed the originality check against the 474 knowledge-base texts; the remaining shared sequences are constitutional text (Article 142), official scheme and ministry names, and standard question wording. Before writing, each candidate topic was searched for in Mocks 1–3, and topics already used were dropped. After writing, each batch was checked against Mocks 1–3: a DICGC question and a National Quantum Mission question that overlapped earlier mocks were replaced (with Basel III and Mission Mausam). Current-affairs facts were checked on 2026-12-04: SC sub-classification, electoral bonds, the new criminal laws, the PM Internship Scheme, the National Critical Mineral Mission, e₹, UPI, COP30, CBD COP17, ISFR 2023, the Great Indian Bustard climate ruling, the 2024 ISRO approvals, the India Semiconductor Mission, Mission Mausam, the PM-JAY 70+ extension, the Deep Ocean Mission, Bangladesh's and Nepal's 2026 elections, Bulgaria's euro adoption, 2025 heads of government, international organisation heads, simultaneous elections, classical languages, E20, the Vibrant Villages Programme (phase II), and the Digital Agriculture Mission.
- [ ] Subject-expert review of Mock 4 (reviewer sheet `gs1-mock-04.md`).
- [x] GS Paper I Mock 5 complete: 100 questions (`content/prelims-2027/gs1-mock-05.csv`), the first Phase 2 mock, with more current affairs and 20 Hard, 68 Medium and 12 Easy questions. Importer dry run 100 of 100 valid. Answer key A 25, B 25, C 25, D 25, longest run 3. Every batch passed the originality check against the 474 knowledge-base texts (remaining overlaps are constitutional or statutory text and official names), against Mocks 1–4, and across the four batches. Review fixes: a second Tamil Nadu 2026 question was rewritten as a static Article 164 question, and a duplicate PM Viksit Bharat Rozgar Yojana question was replaced with ONDC. Current-affairs facts were checked on 2026-12-04, including the 2026 Assembly election results, ad hoc High Court judges, the Banking Laws (Amendment) Act 2025, RRB amalgamation, external debt at end-March 2026, the Alliance of Sahel States, Budget 2026-27 capex, the Aravalli definition orders, WMO 2024, the Loss and Damage Fund, the Genome India data release, the PSLV-C61 and C62 failures, NVS-02, CMS-03, satcom authorisation, the RDI scheme, the rare earth magnet scheme, the National Sports Governance Act, the Jan Vishwas Act 2026, the 2025 maritime Acts, the shipbuilding package, India–Oman CEPA, the India–New Zealand FTA, the Kabul embassy, and India–Bhutan rail links.
- [ ] Subject-expert review of Mock 5 (reviewer sheet `gs1-mock-05.md`).
- [ ] Mocks 6–12 and CSAT mocks (series plan in the README).

## Notes / risks / links

- **Accuracy:** the questions were written and cross-checked against the cited sources by an AI agent. A subject expert still has to review them before any paid test uses them.
- **Copyright:** much of the knowledge base is coaching institutes' test material. It is used only to map coverage; questions are written from primary sources (README, "Sourcing rules").
- **Pattern evidence:** analyses of the 2026 paper (Drishti IAS, LotusArise, EKAM IAS) agree it was statement-heavy and more current-affairs-linked, with History & Culture largest at about 20 questions. Their subject counts differ by how they classify questions.
- **Knowledge base:** 451 files, of which 450 PDFs were extracted to text. About 15 are scanned images with no text layer, mostly Mains GS4 papers and topper copies, which are irrelevant to Prelims. The zipped Vision GS Tests 1–23 were not opened; the same tests appear as separate PDFs.
- **Assembling tests:** the admin test page adds questions 25 per page, in no fixed order. A follow-up could let an admin attach an ordered list of `externalKey`s to a test in one step, so a mock keeps its paper order.
