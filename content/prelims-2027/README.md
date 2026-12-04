# Prelims 2027 question bank (original content)

Original UPSC CSE Prelims questions for the test series. Every file here is **draft content**. Questions go through the admin review workflow before they reach a test (SPEC-005, WI-005), and a subject expert should check each answer key before a paid test uses it.

## Files

| File | What it is |
| --- | --- |
| `gs1-pilot-batch-01.csv` | 25 static GS Paper I questions in the admin import format. This is the pilot batch for maintainer review of style and difficulty. |
| `originality_check.py` | Reports 8-word sequences shared between a batch CSV and a folder of extracted knowledge-base text, ignoring standard UPSC format wording. Run `python originality_check.py <batch.csv> <text-folder>`. |
| `gs1-pilot-batch-01.py` | Source of the CSV. Edit questions here, then run `python gs1-pilot-batch-01.py gs1-pilot-batch-01.csv`. The script prints the answer-key and subject distribution. |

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

## Reviewer checklist (per question)

- [ ] The keyed answer is correct per the cited source, and no other option is defensible.
- [ ] Every statement is unambiguously true or false (no "generally", "mostly" or "usually" unless the source says so).
- [ ] For Statement-I/II, the "explains" relationship is clear-cut either way.
- [ ] Facts that can change carry an "as of" date, or are avoided.
- [ ] The explanation says why each statement or pair is right or wrong, and ends with a checkable `Source:`.
- [ ] Subject, topic and difficulty tags are right.

## Originality check

Before each batch is committed, compare every 8-word sequence of each stem and explanation against the text extracted from the knowledge base. Any match longer than standard phrasing (for example the wording of a constitutional article) is rewritten. Record the result in the batch's work item.
