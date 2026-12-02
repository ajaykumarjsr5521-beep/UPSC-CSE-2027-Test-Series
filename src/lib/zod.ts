import { z } from "zod";

/**
 * The project's single zod entry point (WI-011). Import `z` from "@/lib/zod", never from "zod" (ESLint enforces it).
 *
 * zod 4 reworded its built-in English messages ("Required" → "Invalid input: expected string, received undefined").
 * Users see these messages on forms that don't set their own, so this error map reproduces the zod 3 wording to
 * keep the upgrade free of visible changes (pinned by tests/unit/validation-contract.test.ts). Messages set on a
 * schema always win over this map. Friendlier wording is tracked separately in WI-014.
 */

function receivedType(input: unknown): string {
  if (input === undefined) return "undefined";
  if (input === null) return "null";
  if (typeof input === "number") return Number.isNaN(input) ? "nan" : Number.isInteger(input) ? "integer" : "float";
  if (Array.isArray(input)) return "array";
  if (input instanceof Date) return "date";
  return typeof input;
}

const quote = (v: unknown) => (typeof v === "string" ? `'${v}'` : String(v));

type Issue = Parameters<NonNullable<z.core.$ZodConfig["customError"]>>[0];

export function zod3CompatibleMessage(issue: Issue): string | undefined {
  const input = (issue as { input?: unknown }).input;
  switch (issue.code) {
    case "invalid_type": {
      if (input === undefined) return "Required";
      if (issue.expected === "int") return `Expected integer, received ${receivedType(input)}`;
      return `Expected ${issue.expected}, received ${receivedType(input)}`;
    }
    case "invalid_value": {
      if (input === undefined) return "Required";
      return `Invalid enum value. Expected ${issue.values.map(quote).join(" | ")}, received ${quote(input)}`;
    }
    case "too_small": {
      const min = String(issue.minimum);
      if (issue.origin === "string")
        return `String must contain ${issue.exact ? "exactly" : issue.inclusive ? "at least" : "over"} ${min} character(s)`;
      if (issue.origin === "array")
        return `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? "at least" : "more than"} ${min} element(s)`;
      if (issue.origin === "number")
        return `Number must be ${issue.exact ? "exactly equal to " : issue.inclusive ? "greater than or equal to " : "greater than "}${min}`;
      return undefined;
    }
    case "too_big": {
      const max = String(issue.maximum);
      if (issue.origin === "string")
        return `String must contain ${issue.exact ? "exactly" : issue.inclusive ? "at most" : "under"} ${max} character(s)`;
      if (issue.origin === "array")
        return `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? "at most" : "less than"} ${max} element(s)`;
      if (issue.origin === "number")
        return `Number must be ${issue.exact ? "exactly equal to " : issue.inclusive ? "less than or equal to " : "less than "}${max}`;
      return undefined;
    }
    case "invalid_format":
      return issue.format === "regex" ? "Invalid" : `Invalid ${issue.format}`;
    case "custom":
    case "invalid_union":
      return "Invalid input";
    default:
      return undefined; // fall back to zod's own message
  }
}

z.config({ customError: zod3CompatibleMessage });

export { z };
