import { describe, expect, it } from "vitest";
import { z } from "@/lib/zod";

const message = (schema: z.ZodType, input: unknown) => schema.safeParse(input).error?.issues[0].message;

describe("default validation messages (SPEC-004 FR-9, WI-014)", () => {
  it.each<[string, z.ZodType, unknown, string]>([
    ["missing text", z.string(), undefined, "This field is required."],
    ["null", z.string(), null, "This field is required."],
    ["empty required text", z.string().min(1), "", "This field is required."],
    ["wrong type", z.string(), 5, "Enter a valid value."],
    ["not a number", z.coerce.number(), "abc", "Enter a number."],
    ["fraction", z.coerce.number().int(), "1.5", "Enter a whole number."],
    ["missing choice", z.enum(["A", "B"]), undefined, "Choose an option."],
    ["unknown choice", z.enum(["A", "B"]), "X", "Choose an option."],
    ["short text", z.string().min(3), "ab", "Use at least 3 characters."],
    ["long text, singular", z.string().max(1), "ab", "Use at most 1 character."],
    ["exact length", z.string().length(2), "a", "Use exactly 2 characters."],
    ["small number", z.number().min(1), 0, "Enter 1 or more."],
    ["not positive", z.number().positive(), 0, "Enter a number greater than 0."],
    ["large number", z.number().max(300), 999, "Enter 300 or less."],
    ["short list", z.array(z.string()).min(1), [], "Add at least 1 item."],
    ["long list", z.array(z.string()).max(1), ["a", "b"], "Add at most 1 item."],
    ["email", z.string().email(), "x", "Enter a valid email address."],
    ["url", z.string().url(), "x", "Enter a valid web address."],
    ["pattern", z.string().regex(/^a$/), "b", "Enter a valid value."],
    ["invalid date", z.coerce.date(), "garbage", "Enter a valid date."],
    ["multiple of", z.number().multipleOf(5), 3, "Enter a valid value."],
    ["custom rule without a message", z.string().refine(() => false), "a", "Enter a valid value."],
    ["union", z.union([z.string(), z.number()]), true, "Enter a valid value."],
  ])("%s", (_name, schema, input, expected) => {
    expect(message(schema, input)).toBe(expected);
  });

  it("a message set on the schema wins", () => {
    expect(message(z.string().min(3, "Own message."), "a")).toBe("Own message.");
  });
});
