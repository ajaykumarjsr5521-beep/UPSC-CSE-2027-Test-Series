"""Report 8-word sequences shared between a question CSV and extracted knowledge-base text."""
import csv, re, sys, os, collections
N = 8
tok = lambda s: re.findall(r"[a-z0-9]+", s.lower())
csv_path, kb_dir = sys.argv[1], sys.argv[2]
BOILER = " ".join([
  "how many of the above statements are correct only one only two all three none only three all four",
  "how many of the above pairs are correctly matched only one only two only three all four",
  "consider the following statements statement i statement ii which one of the following is correct in respect of the above statements",
  "both statement i and statement ii are correct and statement ii explains statement i",
  "both statement i and statement ii are correct but statement ii does not explain statement i",
  "statement i is correct but statement ii is incorrect statement i is incorrect but statement ii is correct",
  "which of the statements given above is are correct select the correct answer using the code given below"])
bt = tok(BOILER); boiler = {tuple(bt[i:i+N]) for i in range(len(bt)-N+1)}
def is_boiler(g):
    # drop n-grams made only of format words
    return g in boiler or set(g) <= set(bt)
grams = collections.defaultdict(set)  # gram -> question keys
for row in csv.DictReader(open(csv_path, encoding="utf-8")):
    text = " ".join(row[k] for k in ("stem", "choiceA", "choiceB", "choiceC", "choiceD", "explanation"))
    t = tok(text)
    for i in range(len(t) - N + 1):
        g = tuple(t[i:i + N])
        if not is_boiler(g): grams[g].add(row["externalKey"])
hits = collections.defaultdict(lambda: collections.defaultdict(set))  # key -> file -> grams
files = 0
for f in sorted(os.listdir(kb_dir)):
    files += 1
    t = tok(open(os.path.join(kb_dir, f), encoding="utf-8", errors="ignore").read())
    for i in range(len(t) - N + 1):
        g = tuple(t[i:i + N])
        if g in grams:
            for k in grams[g]:
                hits[k][f].add(" ".join(g))
print(f"{files} knowledge-base files scanned; {len(grams)} distinct 8-grams in the batch")
for k in sorted(hits):
    allg = set().union(*hits[k].values())
    print(f"\n{k}: {len(allg)} shared 8-grams in {len(hits[k])} files")
    for g in sorted(allg)[:12]:
        print("   ", g)
if not hits: print("No shared 8-word sequences.")
