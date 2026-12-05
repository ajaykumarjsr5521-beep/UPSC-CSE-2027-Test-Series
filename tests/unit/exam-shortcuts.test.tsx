// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { examShortcut } from "@/components/exam/shortcuts";
import { QuestionPalette, paletteState } from "@/components/exam/QuestionPalette";

afterEach(cleanup);

const key = (k: string, extra: Partial<KeyboardEvent> = {}, target: EventTarget | null = document.body) =>
  ({ key: k, ctrlKey: false, metaKey: false, altKey: false, target, ...extra }) as KeyboardEvent;

describe("exam keyboard shortcuts (WI-033)", () => {
  it("maps letters and digits to options within range", () => {
    expect(examShortcut(key("a"), 4)).toEqual({ type: "choose", index: 0 });
    expect(examShortcut(key("D"), 4)).toEqual({ type: "choose", index: 3 });
    expect(examShortcut(key("2"), 4)).toEqual({ type: "choose", index: 1 });
    expect(examShortcut(key("e"), 4)).toBeNull();
    expect(examShortcut(key("5"), 4)).toBeNull();
  });

  it("moves and marks", () => {
    expect(examShortcut(key("ArrowRight"), 4)).toEqual({ type: "next" });
    expect(examShortcut(key("n"), 4)).toEqual({ type: "next" });
    expect(examShortcut(key("ArrowLeft"), 4)).toEqual({ type: "prev" });
    expect(examShortcut(key("m"), 4)).toEqual({ type: "mark" });
  });

  it("leaves modifier combos to the integrity guard and the OS", () => {
    expect(examShortcut(key("c", { ctrlKey: true }), 4)).toBeNull();
    expect(examShortcut(key("a", { metaKey: true }), 4)).toBeNull();
    expect(examShortcut(key("Tab", { altKey: true }), 4)).toBeNull();
  });

  it("keeps arrows native on a focused option radio", () => {
    const radio = document.createElement("input");
    radio.type = "radio";
    document.body.append(radio);
    expect(examShortcut(key("ArrowRight", {}, radio), 4)).toBeNull();
    expect(examShortcut(key("b", {}, radio), 4)).toEqual({ type: "choose", index: 1 });
    radio.remove();
  });
});

describe("question palette (WI-033)", () => {
  it("labels each state for screen readers", () => {
    expect(paletteState({ selectedChoiceId: "x", markedForReview: true, visited: true }).text).toBe(
      "answered, marked for review",
    );
    expect(paletteState({ selectedChoiceId: null, markedForReview: false, visited: true }).text).toBe("not answered");
    expect(paletteState({ selectedChoiceId: null, markedForReview: false, visited: false }).text).toBe("not visited");
  });

  it("marks the current question and jumps on click", () => {
    const onGo = vi.fn();
    render(
      <QuestionPalette
        ids={["q1", "q2"]}
        answers={{
          q1: { selectedChoiceId: "c", markedForReview: false, visited: true },
          q2: { selectedChoiceId: null, markedForReview: false, visited: false },
        }}
        current={0}
        counts={{ answered: 1, notAnswered: 0, notVisited: 1, marked: 0 }}
        onGo={onGo}
      />,
    );
    expect(screen.getByRole("button", { name: "Question 1: answered" }).getAttribute("aria-current")).toBe("step");
    fireEvent.click(screen.getByRole("button", { name: "Question 2: not visited" }));
    expect(onGo).toHaveBeenCalledWith(1);
  });
});
