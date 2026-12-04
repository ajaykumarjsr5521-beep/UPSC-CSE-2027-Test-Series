import { describe, expect, it } from "vitest";
import { compareAt, percentOff } from "@/components/Price";

describe("original price (WI-028)", () => {
  it("shows only a set original price above a paid price", () => {
    expect(compareAt(49900, 79900)).toBe(79900);
    expect(compareAt(49900, null)).toBeNull();
    expect(compareAt(49900, 49900)).toBeNull();
    expect(compareAt(49900, 39900)).toBeNull();
    expect(compareAt(0, 79900)).toBeNull();
  });

  it("rounds the saving to a whole percent", () => {
    expect(percentOff(149900, 249900)).toBe(40);
    expect(percentOff(49900, 79900)).toBe(38);
  });
});
