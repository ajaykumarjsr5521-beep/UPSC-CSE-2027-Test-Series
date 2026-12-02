/**
 * Validates the spec-driven-development artifacts (docs/process/WORKFLOW.md):
 * ADRs, specs and work items have valid headers and are indexed; supersede links are
 * bidirectional; every ADR-/SPEC-/WI- reference resolves; relative Markdown links resolve.
 *
 * Usage: `npm run docs:check` (runs in CI). Exits 1 and lists every problem found.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const DOCS = join(ROOT, "docs");
const ADR_DIR = join(DOCS, "adr");
const SPEC_DIR = join(DOCS, "specs");
const WI_DIR = join(DOCS, "work-items");

const ADR_STATUSES = ["Proposed", "Accepted", "Rejected", "Deprecated"];
const SPEC_STATUSES = ["Draft", "Approved", "Implemented", "Deprecated"];
const WI_STATUSES = ["Proposed", "Ready", "In progress", "In review", "Done", "Dropped"];
const WI_TYPES = ["Feature", "Bug", "Chore", "Ops", "Spike", "Docs"];
const WI_PRIORITIES = ["P0", "P1", "P2", "P3"];

const errors: string[] = [];
const fail = (file: string, msg: string) => errors.push(`${relative(ROOT, file).replace(/\\/g, "/")}: ${msg}`);

const read = (file: string) => readFileSync(file, "utf8").replace(/\r\n/g, "\n");
/** Strip HTML comments so template hints (`<!-- Proposed | Accepted -->`) are not parsed as values. */
const stripComments = (s: string) => s.replace(/<!--[\s\S]*?-->/g, "");

function field(text: string, name: string): string | undefined {
  const m = stripComments(text).match(new RegExp(`^- ${name}:[ \\t]*(.*)$`, "m"));
  return m ? m[1].trim() : undefined;
}

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith(".md")) out.push(p);
  }
  return out;
}

const isTemplate = (file: string) => /[\\/]_template|0000-template\.md$/.test(file);

// ---------- ADRs ----------
type Adr = { id: string; file: string; status: string; supersedes: string[] };
const adrs = new Map<string, Adr>();
const adrIndex = read(join(ADR_DIR, "README.md"));

for (const name of readdirSync(ADR_DIR).sort()) {
  if (name === "README.md" || name === "0000-template.md") continue;
  const file = join(ADR_DIR, name);
  const m = name.match(/^(\d{4})-[a-z0-9-]+\.md$/);
  if (!m) {
    fail(file, "ADR file name must be NNNN-kebab-title.md");
    continue;
  }
  const id = `ADR-${m[1]}`;
  const text = read(file);
  if (!new RegExp(`^# ${id}: \\S`, "m").test(text)) fail(file, `first heading must be "# ${id}: <title>"`);
  const status = field(text, "Status") ?? "";
  const supersededBy = status.match(/^Superseded by (ADR-\d{4})$/);
  if (!ADR_STATUSES.includes(status) && !supersededBy) {
    fail(file, `Status "${status}" must be one of ${ADR_STATUSES.join(", ")} or "Superseded by ADR-NNNN"`);
  }
  if (!field(text, "Date")?.match(/^\d{4}-\d{2}-\d{2}/)) fail(file, "Date must start with YYYY-MM-DD");
  const supersedes = (field(text, "Supersedes") ?? "").match(/ADR-\d{4}/g) ?? [];
  if (adrs.has(id)) fail(file, `duplicate ${id}`);
  adrs.set(id, { id, file, status, supersedes });
  const row = adrIndex.split("\n").find((l) => l.startsWith("|") && l.includes(`](${name})`));
  if (!row) fail(file, "not listed in docs/adr/README.md");
  else if (!row.includes(`| ${status} |`)) fail(file, `status in docs/adr/README.md does not match "${status}"`);
}

for (const adr of adrs.values()) {
  const by = adr.status.match(/^Superseded by (ADR-\d{4})$/)?.[1];
  if (by) {
    const newer = adrs.get(by);
    if (!newer) fail(adr.file, `superseded by unknown ${by}`);
    else if (!newer.supersedes.includes(adr.id)) fail(newer.file, `must declare "Supersedes: ${adr.id}"`);
  }
  for (const old of adr.supersedes) {
    const older = adrs.get(old);
    if (!older) fail(adr.file, `supersedes unknown ${old}`);
    else if (adr.status === "Accepted" && older.status !== `Superseded by ${adr.id}`) {
      fail(older.file, `status must be "Superseded by ${adr.id}" (latest wins, ADR-0012)`);
    }
  }
}

// ---------- Specs ----------
const specIds = new Set<string>();
const specIndex = read(join(SPEC_DIR, "README.md"));

for (const name of readdirSync(SPEC_DIR).sort()) {
  const dir = join(SPEC_DIR, name);
  if (!statSync(dir).isDirectory() || name === "_template") continue;
  const m = name.match(/^(SPEC-\d{3})-[a-z0-9-]+$/);
  if (!m) {
    fail(dir, "spec folder must be SPEC-NNN-kebab-title");
    continue;
  }
  const id = m[1];
  const file = join(dir, "spec.md");
  if (!existsSync(file)) {
    fail(dir, "missing spec.md");
    continue;
  }
  if (specIds.has(id)) fail(file, `duplicate ${id}`);
  specIds.add(id);
  const text = read(file);
  if (!new RegExp(`^# ${id}: \\S`, "m").test(text)) fail(file, `first heading must be "# ${id}: <title>"`);
  const status = field(text, "Status") ?? "";
  if (!SPEC_STATUSES.includes(status) && !/^Superseded by SPEC-\d{3}$/.test(status)) {
    fail(file, `Status "${status}" must be one of ${SPEC_STATUSES.join(", ")} or "Superseded by SPEC-NNN"`);
  }
  if (["Approved", "Implemented"].includes(status) && stripComments(text).includes("[NEEDS CLARIFICATION")) {
    fail(file, `an ${status} spec must not contain [NEEDS CLARIFICATION] markers`);
  }
  if (!/^\| AC-\d+ \|/m.test(text)) fail(file, "needs at least one acceptance criterion row (| AC-1 | … |)");
  if (!/^## Revision history/m.test(text)) fail(file, 'needs a "## Revision history" section');
  const row = specIndex.split("\n").find((l) => l.startsWith("|") && l.includes(`](${name}/spec.md)`));
  if (!row) fail(file, "not listed in docs/specs/README.md");
  else if (!row.trimEnd().endsWith(`| ${status} |`))
    fail(file, `status in docs/specs/README.md does not match "${status}"`);
}

// ---------- Work items ----------
const wiIds = new Set<string>();
const backlog = read(join(WI_DIR, "BACKLOG.md"));
const doneSection = backlog.split(/^## Done/m)[1] ?? "";

for (const name of readdirSync(WI_DIR).sort()) {
  if (name === "BACKLOG.md" || name === "_template.md") continue;
  const file = join(WI_DIR, name);
  const m = name.match(/^(WI-\d{3})-[a-z0-9-]+\.md$/);
  if (!m) {
    fail(file, "work item file name must be WI-NNN-kebab-title.md");
    continue;
  }
  const id = m[1];
  if (wiIds.has(id)) fail(file, `duplicate ${id}`);
  wiIds.add(id);
  const text = read(file);
  if (!new RegExp(`^# ${id}: \\S`, "m").test(text)) fail(file, `first heading must be "# ${id}: <title>"`);
  const status = field(text, "Status") ?? "";
  if (!WI_STATUSES.includes(status)) fail(file, `Status "${status}" must be one of ${WI_STATUSES.join(", ")}`);
  if (!WI_TYPES.includes(field(text, "Type") ?? "")) fail(file, `Type must be one of ${WI_TYPES.join(", ")}`);
  if (!WI_PRIORITIES.includes(field(text, "Priority") ?? ""))
    fail(file, `Priority must be one of ${WI_PRIORITIES.join(", ")}`);
  const row = backlog.split("\n").find((l) => l.startsWith("|") && l.includes(`](${name})`));
  if (!row) fail(file, "not listed in docs/work-items/BACKLOG.md");
  else if (["Done", "Dropped"].includes(status) !== doneSection.includes(`](${name})`)) {
    fail(file, `status "${status}" does not match its BACKLOG.md section (Done/Dropped items go under "## Done")`);
  } else if (!["Done", "Dropped"].includes(status) && !row.includes(`| ${status} |`)) {
    fail(file, `status in BACKLOG.md does not match "${status}"`);
  }
}

// ---------- Cross-references and links ----------
const scanned = [...walk(DOCS), join(ROOT, "AGENTS.md"), join(ROOT, "CLAUDE.md"), join(ROOT, "README.md")].filter(
  (f) => existsSync(f) && !isTemplate(f),
);

for (const file of scanned) {
  const text = stripComments(read(file)).replace(/```[\s\S]*?```/g, "");
  for (const [ref] of text.matchAll(/\b(?:ADR-\d{4}|SPEC-\d{3}|WI-\d{3})\b/g)) {
    const known = ref.startsWith("ADR-") ? adrs.has(ref) : ref.startsWith("SPEC-") ? specIds.has(ref) : wiIds.has(ref);
    if (!known) fail(file, `reference to unknown ${ref}`);
  }
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const path = decodeURIComponent(target.split("#")[0]);
    if (path && !existsSync(resolve(dirname(file), path))) fail(file, `broken link → ${target}`);
  }
}

if (errors.length) {
  console.error(`docs:check found ${errors.length} problem(s):\n${errors.map((e) => `  - ${e}`).join("\n")}`);
  process.exit(1);
}
console.info(
  `docs:check OK — ${adrs.size} ADRs, ${specIds.size} specs, ${wiIds.size} work items, ${scanned.length} files scanned.`,
);
