import { describe, expect, it } from "vitest";
import { AppError, parseOrThrow } from "@/server/errors";
import { passwordSchema, profileSchema, registerSchema } from "@/server/services/auth";
import { patternSchema, questionSchema, seriesSchema, testSchema } from "@/server/services/content";

/**
 * Validation contract (WI-011). Pins the user-visible field errors and the parsed output (defaults, coercion,
 * transforms) of the exported schemas, so a zod major upgrade can't silently change what users see or what the
 * services receive. WI-014 replaced the zod 3 default wording with plain language.
 */
type Schema = Parameters<typeof parseOrThrow>[0];

const TECHNICAL = /\b(nan|enum|string|boolean|integer|float|array|object|null|undefined|expected|received)\b|\(s\)/i;

function fieldErrors(schema: Schema, input: unknown) {
  try {
    parseOrThrow(schema, input);
  } catch (e) {
    if (e instanceof AppError) {
      // WI-014: developer wording must never reach a form.
      for (const m of Object.values(e.fieldErrors ?? {})) expect(m).not.toMatch(TECHNICAL);
      return { code: e.code, message: e.message, fieldErrors: e.fieldErrors };
    }
    throw e;
  }
  throw new Error("expected validation to fail");
}

describe("validation contract: accounts", () => {
  it("password rules", () => {
    expect(fieldErrors(passwordSchema, "short1")).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "_": "Use at least 10 characters.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(passwordSchema, "lettersonlyhere")).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "_": "Include at least one letter and one number.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(passwordSchema, `a1${"x".repeat(127)}`)).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "_": "Use at most 128 characters.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(passwordSchema, undefined)).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "_": "This field is required.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
  });

  it("registration: missing and invalid fields", () => {
    expect(fieldErrors(registerSchema, {})).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "acceptTerms": "You must accept the terms and privacy policy.",
          "confirmAge": "You must be 18 or older to create an account.",
          "email": "This field is required.",
          "name": "This field is required.",
          "password": "This field is required.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(
      fieldErrors(registerSchema, {
        name: "A",
        email: "not-an-email",
        password: "abc",
        timezone: "Mars/Olympus",
        acceptTerms: false,
        confirmAge: false,
      }),
    ).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "acceptTerms": "You must accept the terms and privacy policy.",
          "confirmAge": "You must be 18 or older to create an account.",
          "email": "Enter a valid email address.",
          "name": "Enter your name.",
          "password": "Use at least 10 characters.",
          "timezone": "Invalid timezone.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(registerSchema, { name: "x".repeat(81), email: `${"a".repeat(250)}@x.io` }))
      .toMatchInlineSnapshot(`
        {
          "code": "VALIDATION",
          "fieldErrors": {
            "acceptTerms": "You must accept the terms and privacy policy.",
            "confirmAge": "You must be 18 or older to create an account.",
            "email": "Use at most 254 characters.",
            "name": "Use at most 80 characters.",
            "password": "This field is required.",
          },
          "message": "Please correct the highlighted fields.",
        }
      `);
  });

  it("registration: normalises input and applies the timezone default", () => {
    expect(
      parseOrThrow(registerSchema, {
        name: "  Asha Rao ",
        email: "  Asha@Example.COM ",
        password: "Password123",
        acceptTerms: true,
        confirmAge: true,
      }),
    ).toMatchInlineSnapshot(`
      {
        "acceptTerms": true,
        "confirmAge": true,
        "email": "asha@example.com",
        "name": "Asha Rao",
        "password": "Password123",
        "timezone": "Asia/Kolkata",
      }
    `);
  });

  it("profile: coercion, defaults and transforms of form values", () => {
    expect(
      parseOrThrow(profileSchema, {
        name: "Asha",
        displayName: "",
        showOnLeaderboard: "on",
        timezone: "Asia/Kolkata",
        reminderLeadHours: "24",
      }),
    ).toMatchInlineSnapshot(`
      {
        "displayName": null,
        "emailReminders": false,
        "name": "Asha",
        "reminderLeadHours": 24,
        "showOnLeaderboard": true,
        "timezone": "Asia/Kolkata",
      }
    `);
    expect(fieldErrors(profileSchema, { name: "Asha", timezone: "Asia/Kolkata", reminderLeadHours: "0" }))
      .toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "reminderLeadHours": "Minimum 1 hour.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(profileSchema, { name: "Asha", reminderLeadHours: "abc" })).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "reminderLeadHours": "Enter a number.",
          "timezone": "This field is required.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(
      fieldErrors(profileSchema, {
        name: "Asha",
        timezone: "UTC",
        reminderLeadHours: "1.5",
        displayName: "d".repeat(41),
      }),
    ).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "displayName": "Use at most 40 characters.",
          "reminderLeadHours": "Enter a whole number.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
  });
});

describe("validation contract: content", () => {
  const validQuestion = {
    subjectId: "s1",
    topicId: "t1",
    difficulty: "MEDIUM",
    stem: "Which article of the Constitution …?",
    explanation: "Because the text says so.",
    choices: ["A1", "B1", "C1", "D1"],
    correctIndex: "2",
  };

  it("question: errors and parsed output", () => {
    expect(fieldErrors(questionSchema, {})).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "choices": "This field is required.",
          "correctIndex": "Choose the correct answer.",
          "difficulty": "Use EASY, MEDIUM or HARD.",
          "explanation": "This field is required.",
          "stem": "This field is required.",
          "subjectId": "This field is required.",
          "topicId": "This field is required.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(questionSchema, { ...validQuestion, choices: ["only"], difficulty: "VERY_HARD" }))
      .toMatchInlineSnapshot(`
        {
          "code": "VALIDATION",
          "fieldErrors": {
            "choices": "At least two choices.",
            "difficulty": "Use EASY, MEDIUM or HARD.",
          },
          "message": "Please correct the highlighted fields.",
        }
      `);
    expect(fieldErrors(questionSchema, { ...validQuestion, correctIndex: "7" })).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "correctIndex": "Choose the correct answer.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(questionSchema, { ...validQuestion, choices: ["a", "", "c"] })).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "choices.1": "Choice text is required.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(parseOrThrow(questionSchema, validQuestion)).toMatchInlineSnapshot(`
      {
        "choices": [
          "A1",
          "B1",
          "C1",
          "D1",
        ],
        "correctIndex": 2,
        "difficulty": "MEDIUM",
        "explanation": "Because the text says so.",
        "stem": "Which article of the Constitution …?",
        "subjectId": "s1",
        "topicId": "t1",
      }
    `);
  });

  it("test: errors and defaults", () => {
    expect(fieldErrors(testSchema, {})).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "access": "Choose an option.",
          "difficulty": "Choose an option.",
          "durationMinutes": "Enter a number.",
          "format": "Choose an option.",
          "instructions": "This field is required.",
          "marksPerCorrect": "Enter a number.",
          "negativeMarks": "Enter a number.",
          "paper": "Choose an option.",
          "seriesId": "This field is required.",
          "slug": "This field is required.",
          "tabSwitchPolicy": "Choose an option.",
          "title": "This field is required.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    const parsed = parseOrThrow(testSchema, {
      seriesId: "ser1",
      title: "GS Mock 1",
      slug: " GS-Mock-1 ",
      format: "FULL_LENGTH",
      paper: "GS1",
      difficulty: "MIXED",
      durationMinutes: "120",
      marksPerCorrect: "2",
      negativeMarks: "0.66",
      instructions: "Read every question carefully.",
      access: "ENROLLED",
      tabSwitchPolicy: "TERMINATE",
    });
    expect(parsed).toMatchInlineSnapshot(`
      {
        "access": "ENROLLED",
        "allowPractice": false,
        "availableUntil": null,
        "description": "",
        "difficulty": "MIXED",
        "durationMinutes": 120,
        "format": "FULL_LENGTH",
        "instructions": "Read every question carefully.",
        "marksPerCorrect": 2,
        "negativeMarks": 0.66,
        "paper": "GS1",
        "patternId": null,
        "seriesId": "ser1",
        "slug": "gs-mock-1",
        "sortOrder": 0,
        "tabSwitchPolicy": "TERMINATE",
        "title": "GS Mock 1",
      }
    `);
    expect(
      fieldErrors(testSchema, {
        ...parsed,
        slug: "Bad Slug!",
        durationMinutes: "3",
        marksPerCorrect: "2.345",
        availableUntil: "garbage",
      }),
    ).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "availableUntil": "Invalid date/time.",
          "durationMinutes": "At least 5 minutes.",
          "marksPerCorrect": "At most 2 decimals.",
          "patternId": "This field is required.",
          "slug": "Use lowercase letters, numbers and dashes.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
  });

  it("series and pattern: default messages on admin forms", () => {
    expect(fieldErrors(seriesSchema, {})).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "description": "This field is required.",
          "difficulty": "Choose an option.",
          "format": "Choose an option.",
          "paper": "Choose an option.",
          "priceRupees": "Enter a number.",
          "slug": "This field is required.",
          "summary": "This field is required.",
          "title": "This field is required.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(fieldErrors(seriesSchema, { title: "ab", summary: "short", priceRupees: "-5", format: "X" }))
      .toMatchInlineSnapshot(`
        {
          "code": "VALIDATION",
          "fieldErrors": {
            "description": "This field is required.",
            "difficulty": "Choose an option.",
            "format": "Choose an option.",
            "paper": "Choose an option.",
            "priceRupees": "Price cannot be negative.",
            "slug": "This field is required.",
            "summary": "Use at least 10 characters.",
            "title": "Use at least 3 characters.",
          },
          "message": "Please correct the highlighted fields.",
        }
      `);
    expect(fieldErrors(patternSchema, {})).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "durationMinutes": "Enter a number.",
          "marksPerCorrect": "Enter a number.",
          "name": "This field is required.",
          "negativeMarks": "Enter a number.",
          "questionCount": "Enter a number.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(
      fieldErrors(patternSchema, {
        name: "Full",
        questionCount: "0",
        durationMinutes: "999",
        marksPerCorrect: "-1",
        negativeMarks: "abc",
      }),
    ).toMatchInlineSnapshot(`
      {
        "code": "VALIDATION",
        "fieldErrors": {
          "durationMinutes": "Enter 300 or less.",
          "marksPerCorrect": "Must be 0 or more.",
          "negativeMarks": "Enter a number.",
          "questionCount": "Enter 1 or more.",
        },
        "message": "Please correct the highlighted fields.",
      }
    `);
    expect(
      parseOrThrow(patternSchema, {
        name: " GS full ",
        questionCount: "100",
        durationMinutes: "120",
        marksPerCorrect: "2",
        negativeMarks: "0.66",
      }),
    ).toMatchInlineSnapshot(`
      {
        "durationMinutes": 120,
        "marksPerCorrect": 2,
        "name": "GS full",
        "negativeMarks": 0.66,
        "questionCount": 100,
      }
    `);
  });
});
