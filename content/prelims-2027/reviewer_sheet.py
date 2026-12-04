"""Write a Markdown reviewer sheet (summary plus per-question key table) for a mock CSV.

Usage: python reviewer_sheet.py gs1-mock-02.csv gs1-mock-02.md "GS Paper I — Mock 2" build_mock02.py "Sources line" "Originality line"
"""
import collections, csv, re, sys

src, out, title, builder, sources, originality = sys.argv[1:7]
rows = list(csv.DictReader(open(src, encoding="utf-8")))

def fmt(stem):
    if "Statement-I:" in stem: return "Statement-I/II"
    if "pairs" in stem.lower(): return "Pairs"
    if "How many of the above" in stem: return "How many"
    return "Code"

def gist(stem):
    lines = [l.strip() for l in stem.splitlines() if l.strip()]
    if "Statement-I:" in stem:
        g = next(l for l in lines if l.startswith("Statement-I:"))[len("Statement-I:"):].strip()
    elif fmt(stem) == "Pairs" and len(lines) > 1:
        g = lines[1]
    else:
        m = re.match(r"Consider the following (?:statements )?about (.+?):$", lines[0])
        if m:
            g = m.group(1)[0].upper() + m.group(1)[1:]
        elif len(lines) > 1 and re.match(r"1\. ", lines[1]) and lines[0].startswith("Consider the following statements"):
            g = lines[1][3:]
        else:
            g = lines[-1] if lines[-1].startswith("How many") else lines[0]
    g = g.replace("|", "/")
    return g if len(g) <= 100 else g[:100].rstrip() + "…"

subj = collections.Counter(r["subject"] for r in rows)
order = list(dict.fromkeys(r["subject"] for r in rows))
fmts = collections.Counter(fmt(r["stem"]) for r in rows)
keys = collections.Counter(r["correct"] for r in rows)
diff = collections.Counter(r["difficulty"] for r in rows)
run = max(len(m) for m in re.findall(r"A+|B+|C+|D+", "".join(r["correct"] for r in rows)))

L = [f"# {title}: reviewer sheet", "",
     f"Draft: every question still needs subject-expert review before this mock is published in a paid series (see README, \"Reviewer checklist\"). Regenerate `{src}` with `python {builder}`.", "",
     "## Summary", "", "| Measure | Value |", "| --- | --- |",
     f"| Questions | {len(rows)} (GS Paper I pattern: 2 marks each, −0.66 for a wrong answer, 120 minutes) |",
     "| Subjects | " + ", ".join(f"{s} {subj[s]}" for s in order) + " |",
     "| Formats | " + ", ".join(f"{k} {v}" for k, v in fmts.most_common()) + " |",
     "| Answer key | " + ", ".join(f"{k} {keys[k]}" for k in "ABCD") + f"; no letter more than {run} times in a row |".replace("more than 3 times", "more than three times"),
     "| Difficulty tags | " + ", ".join(f"{k} {v}" for k, v in diff.most_common()) + " |",
     f"| Sources | {sources} |", f"| Originality | {originality} |", "",
     "## Questions and key", "", "| # | Key | Subject · topic | Format | Difficulty | Question (opening) |", "| --- | --- | --- | --- | --- | --- |"]
for n, r in enumerate(rows, 1):
    L.append(f"| {n} | {r['correct']} | {r['subject']} · {r['topic']} | {fmt(r['stem'])} | {r['difficulty'].title()} | {gist(r['stem'])} |")
open(out, "w", encoding="utf-8", newline="\n").write("\n".join(L) + "\n")
print(f"wrote {out}")
