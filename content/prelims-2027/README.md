# Prelims 2027 question bank (original content)

Original UPSC CSE Prelims questions for the test series. Every file here is **draft content**. Questions go through the admin review workflow before they reach a test (SPEC-005, WI-005), and a subject expert should check each answer key before a paid test uses it.

## Files

| File | What it is |
| --- | --- |
| `gs1-mock-01.csv` | **GS Paper I, Full-length Mock 1**: 100 questions in paper order (`p27-m01-q001` to `q100`), in the admin import format. |
| `gs1-mock-01.md` | Reviewer sheet for Mock 1: coverage, answer key, and a one-line summary of every question. |
| `build_mock01.py` | Builds `gs1-mock-01.csv` from the four batches. It shuffles within subject blocks with a fixed seed and stops any answer letter repeating more than three times in a row. Run `python build_mock01.py`. |
| `gs1_mock01_batch01.py` … `batch04.py` | Source of the questions, with explanations and sources. Batch 1 is the reviewed pilot (static). Batch 2 is static, drawn from themes in Mains papers. Batch 3 is current affairs (June 2025 – November 2026). Batch 4 fills the blueprint. Edit questions here, then rebuild. |
| `gs1-mock-02.csv` | **GS Paper I, Full-length Mock 2** (harder): 100 questions in paper order (`p27-m02-q001` to `q100`). |
| `gs1-mock-02.md` | Reviewer sheet for Mock 2. |
| `build_mock02.py`, `gs1_mock02_batch01.py` … `batch04.py` | Builder and question sources for Mock 2. Batch 1 is static history, polity and geography. Batch 2 is static economy, environment and science. Batch 3 is current affairs (2025 – November 2026). Batch 4 fills the blueprint, mostly history and international relations. |
| `gs1-mock-03.csv`, `gs1-mock-03.md` | **GS Paper I, Full-length Mock 3** (static-leaning): 100 questions (`p27-m03-q001` to `q100`) and its reviewer sheet. |
| `build_mock03.py`, `gs1_mock03_batch01.py` … `batch04.py` | Builder and question sources for Mock 3. Batch 1 is static history, geography and polity. Batch 2 is static economy, environment and science. Batch 3 is current affairs (2024 – November 2026). Batch 4 fills the blueprint. |
| `gs1-mock-04.csv`, `gs1-mock-04.md` | **GS Paper I, Full-length Mock 4** (static-leaning, end of Phase 1): 100 questions (`p27-m04-q001` to `q100`) and its reviewer sheet. |
| `build_mock04.py`, `gs1_mock04_batch01.py` … `batch04.py` | Builder and question sources for Mock 4. Batch 1 is static history, geography and polity. Batch 2 is static economy, environment and science. Batch 3 is current affairs (2024 – October 2026). Batch 4 fills the blueprint with culture, physical geography, polity and national schemes. |
| `gs1-mock-05.csv`, `gs1-mock-05.md` | **GS Paper I, Full-length Mock 5** (first Phase 2 mock, current-affairs heavier, 20 Hard): 100 questions (`p27-m05-q001` to `q100`) and its reviewer sheet. |
| `build_mock05.py`, `gs1_mock05_batch01.py` … `batch04.py` | Builder and question sources for Mock 5. Batch 1 is history and Indian/physical geography. Batch 2 is polity (including the 2026 Assembly elections), world geography, banking and the external sector. Batch 3 is budget, agriculture, environment and health science. Batch 4 is space, technology, national schemes and international relations (2025–2026). The four batches were written in parallel by separate agents from one brief and then reviewed together. |
| `reviewer_sheet.py` | Writes a reviewer sheet from a mock CSV. Run `python reviewer_sheet.py <mock.csv> <sheet.md> <title> <builder> <sources> <originality>`. |
| `qbank.py` | Shared helpers: the standard UPSC option sets and the CSV writer, which checks that every explanation has a `Source:` line. |
| `originality_check.py` | Reports 8-word sequences shared between a CSV and a folder of extracted knowledge-base text, ignoring standard UPSC format wording. Run `python originality_check.py <batch.csv> <text-folder>`. |

## Importing

Admin → Questions → Import CSV. The importer checks every row first, and imports all rows or none (SPEC-005 FR-9). New questions arrive as **Draft**. Each one then moves Draft → In review → Published by an editor, before being added to a test. Each question's `externalKey` (`p27-…`) is stable, so re-importing an edited file updates the same questions rather than duplicating them.

## Sourcing rules

1. **Facts come from primary or standard sources.** Use the Constitution and statutes (India Code), NCERT textbooks, and official bodies: PIB, RBI, ISRO, MoEFCC, the India Year Book, Yojana and Kurukshetra, UN convention secretariats and the Economic Survey. Each explanation ends with a `Source:` line naming where to check the answer.
2. **Past UPSC papers set the pattern, not the content.** Formats, subject balance and difficulty follow the 2023–2026 Prelims papers. PYQs are never reproduced.
3. **Coaching material is a coverage map only.** Use the maintainer's knowledge base (coaching test papers, notes and pointers) to see which areas are examined and how deeply. Never copy or paraphrase a question, option set or explanation from it. Every batch is checked for word-sequence overlap against the extracted knowledge-base text before it is committed (see "Originality check").
4. **Current affairs are verified against official sources.** Monthly magazines (for example Vision IAS) may point to a topic, but every fact in a question must be confirmed from a primary source: a PIB release, a ministry or agency page, or the official report. Questions must state the "as of" date when a fact can change.
5. **Prefer stable facts.** Avoid questions whose answer depends on contested interpretations, or on figures that change often without a date.

## GS Paper I blueprint (100 questions)

Subject mix, based on the 2024–2026 papers (analyses vary by how they classify questions):

| Area | Questions | Notes |
| --- | --- | --- |
| History, art and culture | 18–20 | Ancient and culture weigh more than in earlier years |
| Economy | 15–17 | Increasingly linked to current institutions and schemes |
| Science and technology | 13–15 | Missions, emerging tech, health |
| Environment and ecology | 10–12 | Species, protected areas, conventions |
| Polity and governance | 10–12 | Articles, bodies, new criminal laws |
| Geography (India and world) | 8–10 | Map-based, rivers, straits, climate |
| International relations and current affairs | 12–15 | Groupings, places in news, summits |

Format mix (target):

| Format | Share |
| --- | --- |
| "How many of the above statements / pairs are correct?" | 45–50% |
| Statement-I / Statement-II | 10–15% |
| Classic code ("1 only / 2 only / both / neither", "1, 2 and 3") | 20–25% |
| Direct single-fact or identification | 10–15% |
| Scenario or application | up to 5% |

Answer-key balance: each of A–D should be the correct answer for 20–30% of questions in a paper, with no long runs of the same letter.

## Series plan (Prelims 2027)

The catalogue already has sectional, half-length, full-length and CSAT series. The proposed content plan below can change:

| Phase | Window | Tests |
| --- | --- | --- |
| 1 | Dec 2026 – Feb 2027 | GS full-length Mocks 1–4 (static-heavy) and subject sectionals |
| 2 | Mar – Apr 2027 | GS full-length Mocks 5–10, with current affairs refreshed each month up to the test date |
| 3 | May 2027 | Final GS Mocks 11–12, plus CSAT full-length mocks |

Each mock is built in batches of 25 that pass the importer dry run and the originality check, with a reviewer sheet like `gs1-mock-01.md`. Later mocks should carry more Hard questions: Mock 1 is tagged mostly Medium (2 Hard), while the 2026 paper was described as moderate to difficult. Mock 2 has 26 Hard, 67 Medium and 7 Easy.

Using Mains material: past Mains themes (for example Pahari painting, schools of philosophy, Lokpal, the Forest Rights Act, OTEC, the Sendai Framework) are turned into factual Prelims angles, because Mains topics often reappear in later Prelims papers.

## Reviewer checklist (per question)

- [ ] The keyed answer is correct per the cited source, and no other option is defensible.
- [ ] Every statement is unambiguously true or false (no "generally", "mostly" or "usually" unless the source says so).
- [ ] For Statement-I/II, the "explains" relationship is clear-cut either way.
- [ ] Facts that can change carry an "as of" date, or are avoided.
- [ ] The explanation says why each statement or pair is right or wrong, and ends with a checkable `Source:`.
- [ ] Subject, topic and difficulty tags are right.

## Originality check

Before each batch is committed, compare every 8-word sequence of each stem and explanation against the text extracted from the knowledge base. Also run the same check against the earlier mocks in this folder, so that a later mock does not test a fact an earlier one already tested. Any match longer than standard phrasing (for example the wording of a constitutional article) is rewritten. Record the result in the batch's work item.
