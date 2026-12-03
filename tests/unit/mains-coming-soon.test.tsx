// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { MainsComingSoonCard } from "@/components/MainsComingSoonCard";

it("Mains card says coming soon and offers nothing to click or buy (WI-019)", () => {
  render(<MainsComingSoonCard />);
  const card = screen.getByRole("region", { name: "UPSC CSE Mains" });
  expect(card.textContent).toContain("Coming soon");
  expect(card.querySelectorAll("a, button")).toHaveLength(0);
  expect(card.textContent).not.toContain("₹");
});
