"""Shared helpers for writing Prelims question batches in the admin CSV import format."""
import csv, collections

HOW3 = ["Only one", "Only two", "All three", "None"]
HOW4 = ["Only one", "Only two", "Only three", "All four"]
CODE2 = ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"]
SI = ["Both Statement-I and Statement-II are correct and Statement-II explains Statement-I",
      "Both Statement-I and Statement-II are correct, but Statement-II does not explain Statement-I",
      "Statement-I is correct, but Statement-II is incorrect",
      "Statement-I is incorrect, but Statement-II is correct"]
HEADER = ["externalKey", "subject", "topic", "difficulty", "stem", "choiceA", "choiceB", "choiceC", "choiceD", "correct", "explanation"]


def stmts(intro, items, q="How many of the above statements are correct?"):
    return intro + "\n" + "\n".join(f"{i + 1}. {s}" for i, s in enumerate(items)) + "\n\n" + q


def code2(intro, items):
    return stmts(intro, items, "Which of the statements given above is/are correct?")


def si(s1, s2):
    return (f"Consider the following statements:\nStatement-I: {s1}\nStatement-II: {s2}\n\n"
            "Which one of the following is correct in respect of the above statements?")


def pairs(intro, head, items):
    return (intro + "\n" + head + "\n" + "\n".join(f"{i + 1}. {a} — {b}" for i, (a, b) in enumerate(items))
            + "\n\nHow many of the above pairs are correctly matched?")


class Batch:
    def __init__(self, prefix):
        self.prefix, self.q = prefix, []

    def add(self, subject, topic, difficulty, stem, choices, correct, explanation):
        assert correct in "ABCD" and len(choices) == 4 and "Source:" in explanation, stem[:60]
        self.q.append(dict(subject=subject, topic=topic, difficulty=difficulty, stem=stem,
                           choices=choices, correct=correct, explanation=explanation))

    def write(self, path):
        with open(path, "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f, lineterminator="\n")
            w.writerow(HEADER)
            for i, q in enumerate(self.q, 1):
                w.writerow([f"{self.prefix}-{i:03d}", q["subject"], q["topic"], q["difficulty"], q["stem"],
                            *q["choices"], q["correct"], q["explanation"]])
        keys = "".join(q["correct"] for q in self.q)
        run = max(len(r) for r in __import__("re").findall(r"A+|B+|C+|D+", keys))
        print(f"{len(self.q)} questions -> {path}")
        print("  answers:", dict(sorted(collections.Counter(keys).items())), "longest run:", run)
        print("  subjects:", dict(collections.Counter(q["subject"] for q in self.q)))
        print("  difficulty:", dict(collections.Counter(q["difficulty"] for q in self.q)))
