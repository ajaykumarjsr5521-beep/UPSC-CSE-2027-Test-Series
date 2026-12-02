import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __dirname = dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

// WI-011: one zod entry point, so the zod-3-compatible error map is always installed.
const ZOD_IMPORT = { name: "zod", message: 'Import { z } from "@/lib/zod" so the shared error map applies.' };

const config = [
  { ignores: [".next/**", "node_modules/**", "coverage/**", "next-env.d.ts", "prisma/migrations/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "no-console": ["warn", { allow: ["warn", "error", "info"] }],
    },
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
