// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CatalogueSkeleton, ExamSkeleton, ResultSkeleton, TestPageSkeleton } from "@/components/Skeletons";

afterEach(cleanup);

it.each([
  [<ExamSkeleton key="e" />, "Loading your test…"],
  [<TestPageSkeleton key="t" />, "Loading test details…"],
  [<ResultSkeleton key="r" />, "Loading your result…"],
  [<CatalogueSkeleton key="c" label="Loading test series…" />, "Loading test series…"],
])("loading placeholder announces itself once and pulses only when motion is OK (WI-034)", (ui, label) => {
  render(ui);
  const status = screen.getByRole("status");
  expect(status.getAttribute("aria-busy")).toBe("true");
  expect(status.querySelector(".sr-only")?.textContent).toBe(label);
  expect(status.querySelector(".animate-pulse")).toBeNull();
  expect(status.querySelector('[class*="motion-safe:animate-pulse"]')).not.toBeNull();
});
