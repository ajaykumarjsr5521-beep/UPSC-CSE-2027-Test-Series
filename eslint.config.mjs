// eslint-config-next 16 ships native flat configs (WI-012), so no FlatCompat shim is needed.
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// WI-011: one zod entry point, so the zod-3-compatible error map is always installed.
const ZOD_IMPORT = { name: "zod", message: 'Import { z } from "@/lib/zod" so the shared error map applies.' };

const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "coverage/**",
      "next-env.d.ts",
      "prisma/migrations/**",
      "src/generated/**",
    ],
  },
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "no-console": ["warn", { allow: ["warn", "error", "info"] }],
    },
  },
  {
    // WI-015: the exam client uses latest-value refs and Date.now() during render. That's correct today (no React
    // Compiler) but flagged by the react-hooks v7 rules that eslint-config-next 16 enables. Refactoring this
    // integrity-critical component needs its own tests first, so the two rules are off for this file only.
    files: ["src/components/exam/ExamClient.tsx"],
    rules: { "react-hooks/refs": "off", "react-hooks/purity": "off" },
  },
  {
    files: ["**/*.{ts,tsx,mjs}"],
    ignores: ["src/lib/zod.ts"],
    rules: { "no-restricted-imports": ["error", { paths: [ZOD_IMPORT] }] },
  },
  {
    // Layering (docs/process/PRINCIPLES.md §11, WI-009): pages, actions, route handlers and components
    // call services/queries; they never use the Prisma client directly. Type-only @prisma/client imports are fine.
    files: ["src/app/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}"],
    ignores: ["src/app/api/health/route.ts"], // DB liveness ping is the one allowed exception
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            ZOD_IMPORT, // flat config replaces (does not merge) rule options, so repeat it here
            {
              name: "@/server/db",
              message:
                "Don't use prisma in src/app or src/components. Add a function in src/server/services or src/server/queries.",
            },
          ],
          patterns: [
            {
              group: ["**/server/db", "**/server/db.ts"],
              message:
                "Don't use prisma in src/app or src/components. Add a function in src/server/services or src/server/queries.",
            },
          ],
        },
      ],
    },
  },
];
export default config;
