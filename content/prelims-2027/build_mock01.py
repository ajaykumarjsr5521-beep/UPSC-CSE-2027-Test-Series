"""Assemble GS Paper I Mock 1 (100 questions) from its four batches into one import CSV, in paper order."""
import csv, collections, random, re, sys
import gs1_mock01_batch01 as b1, gs1_mock01_batch02 as b2, gs1_mock01_batch03 as b3, gs1_mock01_batch04 as b4
from qbank import HEADER

ORDER = ["history", "geography", "environment", "polity", "economy", "science-tech", "current-affairs"]
qs = list(b1.Q) + b2.b.q + b3.b.q + b4.b.q
assert len(qs) == 100, len(qs)
stems = [q["stem"] for q in qs]
assert len(set(stems)) == 100, "duplicate stem"

rng = random.Random(2027)  # fixed seed: the paper order is reproducible
groups = collections.defaultdict(list)
for q in qs:
    groups[q["subject"]].append(q)
for g in groups.values():
    rng.shuffle(g)

def max_run(seq):
    return max(len(m) for m in re.findall(r"A+|B+|C+|D+", "".join(q["correct"] for q in seq)))

paper = [q for s in ORDER for q in groups[s]]
# Break up long runs of the same answer letter by swapping within a subject block.
for _ in range(2000):
    if max_run(paper) <= 3:
        break
    keys = "".join(q["correct"] for q in paper)
    m = next(m for m in re.finditer(r"A{4,}|B{4,}|C{4,}|D{4,}", keys))
    i = m.start() + 3
    same = [j for j in range(len(paper)) if paper[j]["subject"] == paper[i]["subject"] and paper[j]["correct"] != paper[i]["correct"]]
    j = rng.choice(same)
    paper[i], paper[j] = paper[j], paper[i]
assert max_run(paper) <= 3

out = sys.argv[1] if len(sys.argv) > 1 else "gs1-mock-01.csv"
with open(out, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(HEADER)
    for n, q in enumerate(paper, 1):
        w.writerow([f"p27-m01-q{n:03d}", q["subject"], q["topic"], q["difficulty"], q["stem"], *q["choices"], q["correct"], q["explanation"]])

keys = "".join(q["correct"] for q in paper)
print(f"{len(paper)} questions -> {out}")
print("answers:", dict(sorted(collections.Counter(keys).items())), "longest run:", max_run(paper))
print("subjects:", {s: len(groups[s]) for s in ORDER})
print("difficulty:", dict(collections.Counter(q["difficulty"] for q in paper)))
fmt = collections.Counter(
    "statement-I/II" if "Statement-I:" in q["stem"] else
    "pairs" if "pairs given above" in q["stem"] or "pairs are correctly matched" in q["stem"] else
    "how-many" if "How many of the above" in q["stem"] else
    "code" if "is/are correct" in q["stem"] or "code given below" in q["stem"] else "other" for q in paper)
print("formats:", dict(fmt))
print("key:", " ".join(f"{i+1}{c}" for i, c in enumerate(keys)))
