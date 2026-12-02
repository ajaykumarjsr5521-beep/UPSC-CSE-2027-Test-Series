import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __dirname = dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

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
    // Layering (docs/process/PRINCIPLES.md §11, WI-009): pages, actions, route handlers and components
    // call services/queries; they never use the Prisma client directly. Type-only @prisma/client imports are fine.
    files: ["src/app/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}"],
    ignores: ["src/app/api/health/route.ts"], // DB liveness ping is the one allowed exception
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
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
