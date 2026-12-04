// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { NOTE_CATEGORIES, NotesComingSoonCard } from "@/components/NotesComingSoonCard";

it("Notes card says coming soon, lists every category and offers nothing to click or buy (WI-024)", () => {
  render(<NotesComingSoonCard />);
  const card = screen.getByRole("region", { name: "Prelims notes" });
  expect(card.textContent).toContain("Coming soon");
  const items = within(card)
    .getAllByRole("listitem")
    .map((li) => li.textContent);
  expect(items).toHaveLength(NOTE_CATEGORIES.length);
  for (const name of ["Micro notes", "Single-pager notes", "Infographic notes"]) {
    expect(items.some((t) => t?.startsWith(name))).toBe(true);
  }
  expect(card.querySelectorAll("a, button")).toHaveLength(0);
  expect(card.textContent).not.toContain("₹");
});
