import { execSync } from "child_process";

/** Applies migrations (non-destructive) to an isolated test database; tests truncate their own data. */
export default function setup() {
  const url =
    process.env.TEST_DATABASE_URL ?? "postgresql://upsc:upsc_dev_password@localhost:5433/upsc_test?schema=public";
  if (!/test/i.test(url))
    throw new Error("Refusing to run tests against a database whose name does not contain 'test'");
  execSync("npx prisma migrate deploy", {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: url, PRISMA_HIDE_UPDATE_MESSAGE: "1" },
  });
}
