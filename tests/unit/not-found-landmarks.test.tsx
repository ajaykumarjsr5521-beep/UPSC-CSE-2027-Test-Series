// @vitest-environment jsdom
import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RootNotFound from "@/app/not-found";
import SiteNotFound from "@/app/(site)/not-found";
import ExamNotFound from "@/app/(exam)/not-found";

const APP = path.join(process.cwd(), "src/app");

describe("not-found pages fit their layout (WI-021)", () => {
  it("the root page, rendered with only the root layout, has exactly one main#main", () => {
    const { container } = render(<RootNotFound />);
    expect(container.querySelectorAll("main")).toHaveLength(1);
    expect(container.querySelectorAll("#main")).toHaveLength(1);
  });

  it("the site and exam pages add no #main, and the site page adds no main, since their layouts have them", () => {
    const site = render(<SiteNotFound />).container;
    expect(site.querySelectorAll("main, #main")).toHaveLength(0);
    expect(site.querySelector("h1")?.textContent).toBe("Page not found");
    const exam = render(<ExamNotFound />).container;
    expect(exam.querySelectorAll("#main")).toHaveLength(0);
  });

  it('every layout that sets id="main" has its own not-found page', () => {
    const groups = readdirSync(APP, { withFileTypes: true }).filter((d) => d.isDirectory());
    const withMain = groups.filter((d) => {
      const layout = path.join(APP, d.name, "layout.tsx");
      return existsSync(layout) && readFileSync(layout, "utf8").includes('id="main"');
    });
    expect(withMain.map((d) => d.name).sort()).toEqual(["(exam)", "(site)", "admin"]);
    for (const d of withMain) expect(existsSync(path.join(APP, d.name, "not-found.tsx")), d.name).toBe(true);
  });

  it("the app ships an icon, so browsers do not request a missing /favicon.ico", () => {
    expect(readFileSync(path.join(APP, "icon.svg"), "utf8")).toMatch(/^<svg /);
  });
});
