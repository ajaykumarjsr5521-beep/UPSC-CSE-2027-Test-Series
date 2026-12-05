import { describe, expect, it } from "vitest";
import { formatPaise } from "@/lib/format";

describe("formatPaise (WI-036)", () => {
  it("shows whole rupees without decimals and keeps paise when there are any", () => {
    expect(formatPaise(49900)).toBe("₹499");
    expect(formatPaise(129900)).toBe("₹1,299");
    expect(formatPaise(24950)).toBe("₹249.50");
    expect(formatPaise(0)).toBe("Free");
  });
});
