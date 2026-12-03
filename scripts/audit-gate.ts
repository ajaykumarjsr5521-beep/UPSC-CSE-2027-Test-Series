/**
 * Supply-chain gate (WI-007). Runs `npm audit --omit=dev --json` and fails when a production dependency has a
 * high or critical advisory that is not listed in `.github/audit-allowlist.json`.
 *
 * Every allowlist entry must name the work item that removes it and an expiry date, so accepted risk is
 * visible and temporary. Expired entries and stale entries (advisory no longer reported) also fail, which keeps
 * the list current ("latest wins", ADR-0012).
 *
 * Usage: `npm run audit:gate` (runs in CI). `--report <file>` reads a saved audit JSON instead (for tests).
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Advisory = { id: string; title: string; severity: string; url: string; packages: Set<string> };
type AllowEntry = { id: string; package: string; reason: string; workItem: string; expires: string };
type AuditVia = string | { source: number; name: string; title: string; url: string; severity: string };
type AuditReport = { vulnerabilities?: Record<string, { via: AuditVia[] }> };

const ROOT = join(__dirname, "..");
const BLOCKING = new Set(["high", "critical"]);

function loadReport(): AuditReport {
  const i = process.argv.indexOf("--report");
  if (i > 0) return JSON.parse(readFileSync(process.argv[i + 1], "utf8"));
  const args = ["audit", "--omit=dev", "--json"];
  // Under `npm run`, npm_execpath points at npm's CLI script: run it with node directly (no shell, no quoting).
  const npmCli = process.env.npm_execpath;
  const opts = { cwd: ROOT, encoding: "utf8" as const, maxBuffer: 64 * 1024 * 1024 };
  try {
    const out = npmCli
      ? execFileSync(process.execPath, [npmCli, ...args], opts)
      : execFileSync(process.platform === "win32" ? "npm.cmd" : "npm", args, {
          ...opts,
          shell: process.platform === "win32",
        });
    return JSON.parse(out);
  } catch (err) {
    // npm audit exits non-zero when vulnerabilities exist; the JSON is still on stdout.
    const stdout = (err as { stdout?: string }).stdout;
    if (stdout) return JSON.parse(stdout);
    throw err;
  }
}

const ghsa = (url: string) => url.match(/GHSA-[0-9a-z]{4}-[0-9a-z]{4}-[0-9a-z]{4}/)?.[0] ?? url;

const report = loadReport();
const advisories = new Map<string, Advisory>();
for (const [pkg, v] of Object.entries(report.vulnerabilities ?? {})) {
  for (const via of v.via) {
    if (typeof via === "string" || !BLOCKING.has(via.severity)) continue;
    const id = ghsa(via.url);
    const a = advisories.get(id) ?? { id, title: via.title, severity: via.severity, url: via.url, packages: new Set() };
    a.packages.add(pkg);
    advisories.set(id, a);
  }
}

const allowlist: AllowEntry[] = JSON.parse(readFileSync(join(ROOT, ".github", "audit-allowlist.json"), "utf8"));
const today = new Date().toISOString().slice(0, 10);
const problems: string[] = [];

for (const e of allowlist) {
  if (
    !/^GHSA-/.test(e.id) ||
    !e.package ||
    !e.reason ||
    !/^WI-\d{3}$/.test(e.workItem) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(e.expires)
  )
    problems.push(
      `allowlist entry ${JSON.stringify(e)} needs id (GHSA-…), package, reason, workItem (WI-NNN), expires (YYYY-MM-DD)`,
    );
  if (e.expires < today)
    problems.push(
      `allowlist entry ${e.id} (${e.package}) expired on ${e.expires}; fix it via ${e.workItem} or re-justify`,
    );
  if (!advisories.has(e.id))
    problems.push(`allowlist entry ${e.id} (${e.package}) is stale: no longer reported, remove it`);
}

const allowed = new Set(allowlist.map((e) => e.id));
for (const a of advisories.values()) {
  if (!allowed.has(a.id))
    problems.push(`${a.severity.toUpperCase()} ${a.id} in ${[...a.packages].join(", ")}: ${a.title} (${a.url})`);
}

if (problems.length) {
  console.error(`audit:gate failed with ${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  console.error("Fix the dependency, or add a time-boxed entry to .github/audit-allowlist.json linked to a work item.");
  process.exit(1);
}
console.info(
  `audit:gate OK — ${advisories.size} high/critical advisories, all allowlisted until fixed (${allowlist.length} entries).`,
);
