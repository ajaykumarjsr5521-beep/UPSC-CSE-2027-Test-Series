import { z } from "zod";

/**
 * The project's single zod entry point (WI-011). Import `z` from "@/lib/zod", never from "zod" (ESLint enforces it).
 *
 * zod's built-in messages are written for developers ("Invalid input: expected number, received NaN"). Users see them
 * on any field that doesn't set its own message, so this map replaces them with plain language (WI-014, SPEC-004 FR-9).
 * Messages set on a schema always win. tests/unit/validation-contract.test.ts pins the results.
 */

const REQUIRED = "This field is required.";
const INVALID = "Enter a valid value.";

const count = (n: unknown, noun: string) => `${n} ${noun}${Number(n) === 1 ? "" : "s"}`;

type Issue = Parameters<NonNullable<z.core.$ZodConfig["customError"]>>[0];

export function friendlyMessage(issue: Issue): string {
  const input = (issue as { input?: unknown }).input;
  switch (issue.code) {
    case "invalid_type":
      if (input === undefined || input === null) return REQUIRED;
      if (issue.expected === "int") return "Enter a whole number.";
      if (issue.expected === "number") return "Enter a number.";
      if (issue.expected === "date") return "Enter a valid date.";
      return INVALID;
    case "invalid_value":
      return "Choose an option.";
    case "too_small": {
      const min = issue.minimum;
      if (issue.origin === "string") {
        if (issue.exact) return `Use exactly ${count(min, "character")}.`;
        return Number(min) === 1 ? REQUIRED : `Use at least ${count(min, "character")}.`;
      }
      if (issue.origin === "array") return `Add ${issue.exact ? "exactly" : "at least"} ${count(min, "item")}.`;
      if (issue.origin === "number" || issue.origin === "int")
        return issue.inclusive ? `Enter ${min} or more.` : `Enter a number greater than ${min}.`;
      return INVALID;
    }
    case "too_big": {
      const max = issue.maximum;
      if (issue.origin === "string") return `Use ${issue.exact ? "exactly" : "at most"} ${count(max, "character")}.`;
      if (issue.origin === "array") return `Add ${issue.exact ? "exactly" : "at most"} ${count(max, "item")}.`;
      if (issue.origin === "number" || issue.origin === "int")
        return issue.inclusive ? `Enter ${max} or less.` : `Enter a number less than ${max}.`;
      return INVALID;
    }
    case "invalid_format":
      if (issue.format === "email") return "Enter a valid email address.";
      if (issue.format === "url") return "Enter a valid web address.";
      return INVALID;
    default:
      return INVALID;
  }
}

z.config({ customError: friendlyMessage });

export { z };
