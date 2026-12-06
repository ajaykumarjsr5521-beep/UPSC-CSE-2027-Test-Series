import { describe, expect, it } from "vitest";
import { renderEmail } from "@/server/email/templates";

describe("verify-email template (WI-038)", () => {
  it("shows only the button in HTML, and keeps the full link in the plain-text part", () => {
    const link = "https://arjunaias.in/verify-email?token=abc";
    const m = renderEmail("verify-email", { name: "Asha", link });
    expect(m.html).toContain(`href="${link}"`);
    expect(m.html).not.toContain("Or paste this link");
    expect(m.html).not.toContain("expires");
    expect(m.html.split(link)).toHaveLength(2); // the URL appears once: in the button
    expect(m.text).toContain(link);
    expect(m.text).toContain("5 minutes");
  });
});
