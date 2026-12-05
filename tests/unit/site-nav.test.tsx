// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

let pathname = "/dashboard";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));
vi.mock("@/app/actions/auth", () => ({ logoutAction: vi.fn() }));

import { SiteNav } from "@/components/nav/SiteNav";
import { activeSection } from "@/components/nav/active";

afterEach(cleanup);

describe("site navigation (WI-032)", () => {
  it("maps pages to their section", () => {
    expect(activeSection("/dashboard")).toBe("dashboard");
    expect(activeSection("/tests/abc")).toBe("tests");
    expect(activeSection("/results/x")).toBe("tests");
    expect(activeSection("/series")).toBe("tests");
    expect(activeSection("/study-plan/1")).toBe("plan");
    expect(activeSection("/analytics")).toBe("analysis");
    expect(activeSection("/notebookish")).toBeNull();
    expect(activeSection("/profile")).toBeNull();
  });

  it("marks the current section in both the header and the phone tab bar", () => {
    pathname = "/tests/abc";
    render(<SiteNav brand="Arjuna" user={{ name: "Demo Student", unread: 3, isStaff: false }} />);
    const navs = screen.getAllByRole("navigation", { name: "Main" });
    expect(navs).toHaveLength(2);
    for (const nav of navs) {
      const current = within(nav)
        .getAllByRole("link")
        .filter((a) => a.getAttribute("aria-current") === "page");
      expect(current).toHaveLength(1);
      expect(current[0].getAttribute("href")).toBe("/series");
    }
    expect(screen.getByRole("link", { name: "Notifications (3 unread)" })).toBeTruthy();
  });

  it("keeps account links in a menu, with Admin only for staff", () => {
    pathname = "/dashboard";
    const { rerender } = render(<SiteNav brand="Arjuna" user={{ name: "Demo Student", unread: 0, isStaff: false }} />);
    const button = screen.getByRole("button", { name: "Account menu" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Profile" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Sign out" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Admin" })).toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(button.getAttribute("aria-expanded")).toBe("false");

    rerender(<SiteNav brand="Arjuna" user={{ name: "Ajay", unread: 0, isStaff: true }} />);
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    expect(screen.getByRole("link", { name: "Admin" })).toBeTruthy();
  });

  it("shows sign-in links and no tab bar when signed out", () => {
    render(<SiteNav brand="Arjuna" user={null} />);
    expect(screen.getAllByRole("navigation", { name: "Main" })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Sign in" })).toBeTruthy();
  });
});
