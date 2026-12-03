/** CLI job runner: `npm run jobs:reminders`, `npm run jobs:outbox`, or `tsx scripts/run-job.ts <job>`. */
import "./lib/load-env"; // must run before ../src/server/db creates the client (ADR-0013)
import { JOBS, type JobName } from "../src/server/jobs";
import { prisma } from "../src/server/db";
import { logUnexpected } from "../src/server/errors";

async function main() {
  const name = process.argv[2] as JobName;
  if (!name || !(name in JOBS)) {
    console.error(`Usage: tsx scripts/run-job.ts <${Object.keys(JOBS).join("|")}>`);
    process.exit(2);
  }
  const result = await JOBS[name]();
  console.info(JSON.stringify({ job: name, result }));
}

main()
  .catch((e) => {
    logUnexpected(`cron.${process.argv[2]}`, e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
