/**
 * Seed-data contracts. All seeded questions are ORIGINAL SAMPLE content written
 * for this project; they are flagged `isSample: true` in the database.
 */
export type SeedDifficulty = "EASY" | "MEDIUM" | "HARD";

export type SeedQuestion = {
  /** Stable unique key, e.g. "pol-cf-001". Used for idempotent seeding. */
  key: string;
  /** Subject slug from SYLLABUS. */
  subject: string;
  /** Topic slug from SYLLABUS (must belong to `subject`). */
  topic: string;
  difficulty: SeedDifficulty;
  stem: string;
  choices: [string, string, string, string];
  /** Index (0-3) of the single correct choice. */
  correct: 0 | 1 | 2 | 3;
  explanation: string;
};

export type SyllabusTopic = { slug: string; name: string };
export type SyllabusSubject = { slug: string; name: string; paper: "GS1" | "CSAT"; topics: SyllabusTopic[] };

export const SYLLABUS: SyllabusSubject[] = [
  {
    slug: "history",
    name: "History & Culture",
    paper: "GS1",
    topics: [
      { slug: "ancient-india", name: "Ancient India" },
      { slug: "medieval-india", name: "Medieval India" },
      { slug: "modern-india", name: "Modern India & Freedom Struggle" },
      { slug: "art-culture", name: "Art & Culture" },
    ],
  },
  {
    slug: "geography",
    name: "Geography",
    paper: "GS1",
    topics: [
      { slug: "physical-geography", name: "Physical Geography" },
      { slug: "indian-geography", name: "Indian Geography" },
      { slug: "world-geography", name: "World Geography" },
    ],
  },
  {
    slug: "polity",
    name: "Indian Polity & Governance",
    paper: "GS1",
    topics: [
      { slug: "constitution-framework", name: "Constitutional Framework" },
      { slug: "parliament-executive", name: "Parliament & Executive" },
      { slug: "judiciary", name: "Judiciary" },
      { slug: "local-governance", name: "Federalism & Local Governance" },
      { slug: "constitutional-bodies", name: "Constitutional & Statutory Bodies" },
    ],
  },
  {
    slug: "economy",
    name: "Indian Economy",
    paper: "GS1",
    topics: [
      { slug: "macroeconomics-banking", name: "Macroeconomics, Money & Banking" },
      { slug: "fiscal-policy-budget", name: "Fiscal Policy & Budget" },
      { slug: "external-sector", name: "External Sector & Trade" },
      { slug: "agriculture-economy", name: "Agriculture & Rural Economy" },
    ],
  },
  {
    slug: "environment",
    name: "Environment & Ecology",
    paper: "GS1",
    topics: [
      { slug: "ecology-biodiversity", name: "Ecology & Biodiversity" },
      { slug: "climate-change", name: "Climate Change" },
      { slug: "conservation-laws", name: "Conservation, Laws & Institutions" },
    ],
  },
  {
    slug: "science-tech",
    name: "Science & Technology",
    paper: "GS1",
    topics: [
      { slug: "biology-health", name: "Biology & Health" },
      { slug: "space-defence", name: "Space & Defence Technology" },
      { slug: "it-emerging-tech", name: "IT & Emerging Technologies" },
    ],
  },
  {
    slug: "current-affairs",
    name: "Current Affairs (Static-linked)",
    paper: "GS1",
    topics: [
      { slug: "national-schemes", name: "Government Schemes & Institutions" },
      { slug: "international-relations", name: "International Relations & Organisations" },
    ],
  },
  {
    slug: "csat",
    name: "CSAT (Paper II)",
    paper: "CSAT",
    topics: [
      { slug: "reading-comprehension", name: "Reading Comprehension" },
      { slug: "quantitative-aptitude", name: "Quantitative Aptitude" },
      { slug: "logical-reasoning", name: "Logical Reasoning" },
    ],
  },
];
