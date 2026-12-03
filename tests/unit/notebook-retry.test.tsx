// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { RetryQuestion } from "@/components/student/RetryQuestion";

afterEach(cleanup);

const choices = ["A", "B"].map((l) => ({ id: `c${l}`, label: l, text: `Option ${l}` }));
const key = { correctChoiceId: "cB", explanation: "Because B." };
function setup() {
  const retry = vi.fn(async (_q: string, choiceId: string) => ({
    ok: true as const,
    answer: { ...key, choiceId, correct: choiceId === "cB" },
  }));
  const reveal = vi.fn(async () => ({ ok: true as const, answer: key }));
  render(<RetryQuestion questionId="q1" stem="Which one?" choices={choices} retry={retry} reveal={reveal} />);
  return { retry, reveal };
}
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

it("asks for a choice before checking, and shows no answer until then (SPEC-007 AC-4)", () => {
  const { retry } = setup();
  expect(screen.getByRole("group", { name: "Which one?" })).toBeTruthy();
  expect(document.body.textContent).not.toMatch(/correct answer|Because B/);
  click("Check answer");
  expect(screen.getByRole("alert").textContent).toBe("Choose an answer.");
  expect(retry).not.toHaveBeenCalled();
});

it("says in words whether the answer was right, focuses the result, and can be tried again (AC-5)", async () => {
  const { retry } = setup();
  fireEvent.click(screen.getByRole("radio", { name: /Option A/ }));
  click("Check answer");
  const result = await screen.findByRole("status");
  expect(retry).toHaveBeenCalledWith("q1", "cA");
  expect(result.textContent).toMatch(/Not quite.*Because B/);
  await waitFor(() => expect(document.activeElement).toBe(result));
  expect(screen.getByRole("radio", { name: /Option A — your answer/ })).toBeTruthy();
  expect(screen.getByRole("radio", { name: /Option B — correct answer/ })).toBeTruthy();

  click("Try again");
  expect(document.body.textContent).not.toMatch(/correct answer|Because B/);
  fireEvent.click(screen.getByRole("radio", { name: /Option B/ }));
  click("Check answer");
  expect((await screen.findByRole("status")).textContent).toMatch(/Correct! Moved to Mastered/);
});

it("Show answer reveals the key without submitting a choice", async () => {
  const { retry, reveal } = setup();
  click("Show answer");
  expect((await screen.findByRole("status")).textContent).toMatch(/Answer shown.*Because B/);
  expect(reveal).toHaveBeenCalledWith("q1");
  expect(retry).not.toHaveBeenCalled();
});

it("shows an error and keeps the choice when the server can't be reached", async () => {
  const retry = vi.fn().mockRejectedValue(new Error("offline"));
  render(<RetryQuestion questionId="q1" stem="Which one?" choices={choices} retry={retry} reveal={retry} />);
  fireEvent.click(screen.getByRole("radio", { name: /Option A/ }));
  click("Check answer");
  expect((await screen.findByRole("alert")).textContent).toMatch(/Could not reach the server/);
  expect((screen.getByRole("radio", { name: /Option A/ }) as HTMLInputElement).checked).toBe(true);
});
