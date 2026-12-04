/**
 * Development/demo catalogue: 11 series, 65 tests. Prices here are SAMPLE values for
 * local development only — real prices are configured by admins in /admin/series.
 */
export type SeedTest = {
  slug: string;
  title: string;
  format: "SECTIONAL" | "HALF_LENGTH" | "FULL_LENGTH";
  paper: "GS1" | "CSAT";
  difficulty: "EASY" | "MEDIUM" | "HARD" | "MIXED";
  durationMinutes: number;
  pattern?: "gs-full" | "gs-half" | "csat-full";
  /** subject/topic selection: list of [subject, topic|*, count] */
  pick: [string, string, number][];
  free?: boolean;
  /** Days from seed time until scheduled publish (future = upcoming). */
  publishInDays?: number;
};

export type SeedSeries = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  format: "SECTIONAL" | "HALF_LENGTH" | "FULL_LENGTH" | "MIXED";
  paper: "GS1" | "CSAT";
  difficulty: "EASY" | "MEDIUM" | "HARD" | "MIXED";
  samplePriceRupees: number;
  /** WI-028: sample original price shown struck through (dev data only). */
  sampleCompareAtRupees?: number;
  features: string[];
  availableInDays?: number;
  tests: SeedTest[];
};

const topicTest = (
  slug: string,
  title: string,
  subject: string,
  topic: string,
  n: number,
  mins: number,
  difficulty: SeedTest["difficulty"] = "MEDIUM",
  free = false,
): SeedTest => ({
  slug,
  title,
  format: "SECTIONAL",
  paper: subject === "csat" ? "CSAT" : "GS1",
  difficulty,
  durationMinutes: mins,
  pick: [[subject, topic, n]],
  free,
});

const GS_FULL_BLUEPRINT: [string, string, number][] = [
  ["history", "*", 15],
  ["geography", "*", 14],
  ["polity", "*", 18],
  ["economy", "*", 15],
  ["environment", "*", 13],
  ["science-tech", "*", 12],
  ["current-affairs", "*", 13],
];
const half = (bp: [string, string, number][]) =>
  bp
    .map(([s, t, n]) => [s, t, Math.ceil(n / 2)] as [string, string, number])
    .map((x, i) => (i === 0 ? ([x[0], x[1], x[2] - 2] as [string, string, number]) : x));

const sectionalFeatures = [
  "Topic-wise tests mapped to the Prelims syllabus",
  "Detailed explanations for every question",
  "Topic-level accuracy analysis",
  "Practice & timed modes",
];

export const CATALOG: SeedSeries[] = [
  {
    slug: "history-culture-sectional",
    title: "History & Culture — Section-wise Tests",
    summary: "Ancient, medieval and modern India plus art & culture, one focused test per topic.",
    description:
      "Build history fundamentals topic by topic, then consolidate with a cumulative test. Questions follow UPSC statement-based patterns.",
    format: "SECTIONAL",
    paper: "GS1",
    difficulty: "MIXED",
    samplePriceRupees: 499,
    sampleCompareAtRupees: 799,
    features: sectionalFeatures,
    tests: [
      topicTest("ancient-india", "Ancient India", "history", "ancient-india", 8, 12, "MEDIUM", true),
      topicTest("medieval-india", "Medieval India", "history", "medieval-india", 8, 12),
      topicTest("modern-india", "Modern India & Freedom Struggle", "history", "modern-india", 8, 12),
      topicTest("art-culture", "Art & Culture", "history", "art-culture", 8, 12, "HARD"),
      {
        slug: "history-cumulative",
        title: "History & Culture — Cumulative Test",
        format: "SECTIONAL",
        paper: "GS1",
        difficulty: "MIXED",
        durationMinutes: 30,
        pick: [["history", "*", 20]],
      },
    ],
  },
  {
    slug: "geography-sectional",
    title: "Geography — Section-wise Tests",
    summary: "Physical, Indian and world geography with map-based reasoning.",
    description:
      "Section-wise geography tests covering geomorphology, climatology, oceanography, Indian physiography and world regions.",
    format: "SECTIONAL",
    paper: "GS1",
    difficulty: "MIXED",
    samplePriceRupees: 399,
    sampleCompareAtRupees: 699,
    features: sectionalFeatures,
    tests: [
      topicTest("physical-geography", "Physical Geography", "geography", "physical-geography", 8, 12, "MEDIUM", true),
      topicTest("indian-geography", "Indian Geography", "geography", "indian-geography", 8, 12),
      topicTest("world-geography", "World Geography", "geography", "world-geography", 8, 12),
      {
        slug: "geography-cumulative",
        title: "Geography — Cumulative Test",
        format: "SECTIONAL",
        paper: "GS1",
        difficulty: "MIXED",
        durationMinutes: 30,
        pick: [["geography", "*", 20]],
      },
    ],
  },
  {
    slug: "polity-governance-sectional",
    title: "Indian Polity & Governance — Section-wise Tests",
    summary: "Constitution, Parliament, judiciary, federalism and constitutional bodies.",
    description:
      "Five topic tests and a cumulative test covering the full Prelims polity syllabus with emphasis on constitutional provisions.",
    format: "SECTIONAL",
    paper: "GS1",
    difficulty: "MIXED",
    samplePriceRupees: 499,
    sampleCompareAtRupees: 799,
    features: sectionalFeatures,
    tests: [
      topicTest(
        "constitution-framework",
        "Constitutional Framework",
        "polity",
        "constitution-framework",
        8,
        12,
        "EASY",
        true,
      ),
      topicTest("parliament-executive", "Parliament & Executive", "polity", "parliament-executive", 8, 12),
      topicTest("judiciary", "Judiciary", "polity", "judiciary", 8, 12),
      topicTest("local-governance", "Federalism & Local Governance", "polity", "local-governance", 8, 12),
      topicTest(
        "constitutional-bodies",
        "Constitutional & Statutory Bodies",
        "polity",
        "constitutional-bodies",
        8,
        12,
        "HARD",
      ),
      {
        slug: "polity-cumulative",
        title: "Polity — Cumulative Test",
        format: "SECTIONAL",
        paper: "GS1",
        difficulty: "MIXED",
        durationMinutes: 40,
        pick: [["polity", "*", 25]],
      },
    ],
  },
  {
    slug: "economy-sectional",
    title: "Indian Economy — Section-wise Tests",
    summary: "Money & banking, fiscal policy, external sector and agriculture.",
    description:
      "Concept-first economy tests that emphasise mechanisms (monetary transmission, fiscal deficits, balance of payments) over statistics.",
    format: "SECTIONAL",
    paper: "GS1",
    difficulty: "MIXED",
    samplePriceRupees: 449,
    sampleCompareAtRupees: 749,
    features: sectionalFeatures,
    tests: [
      topicTest(
        "macroeconomics-banking",
        "Macroeconomics, Money & Banking",
        "economy",
        "macroeconomics-banking",
        8,
        12,
        "MEDIUM",
        true,
      ),
      topicTest("fiscal-policy-budget", "Fiscal Policy & Budget", "economy", "fiscal-policy-budget", 8, 12),
      topicTest("external-sector", "External Sector & Trade", "economy", "external-sector", 8, 12, "HARD"),
      topicTest("agriculture-economy", "Agriculture & Rural Economy", "economy", "agriculture-economy", 8, 12),
      {
        slug: "economy-cumulative",
        title: "Economy — Cumulative Test",
        format: "SECTIONAL",
        paper: "GS1",
        difficulty: "MIXED",
        durationMinutes: 30,
        pick: [["economy", "*", 20]],
      },
    ],
  },
  {
    slug: "environment-sectional",
    title: "Environment & Ecology — Section-wise Tests",
    summary: "Ecology, biodiversity, climate change and conservation institutions.",
    description:
      "Environment tests covering ecological concepts, climate science and India's conservation laws and institutions.",
    format: "SECTIONAL",
    paper: "GS1",
    difficulty: "MIXED",
    samplePriceRupees: 399,
    sampleCompareAtRupees: 699,
    features: sectionalFeatures,
    tests: [
      topicTest(
        "ecology-biodiversity",
        "Ecology & Biodiversity",
        "environment",
        "ecology-biodiversity",
        8,
        12,
        "MEDIUM",
        true,
      ),
      topicTest("climate-change", "Climate Change", "environment", "climate-change", 8, 12),
      topicTest("conservation-laws", "Conservation, Laws & Institutions", "environment", "conservation-laws", 8, 12),
      {
        slug: "environment-cumulative",
        title: "Environment — Cumulative Test",
        format: "SECTIONAL",
        paper: "GS1",
        difficulty: "MIXED",
        durationMinutes: 30,
        pick: [["environment", "*", 20]],
      },
    ],
  },
  {
    slug: "science-tech-sectional",
    title: "Science & Technology — Section-wise Tests",
    summary: "Biology & health, space & defence, and emerging technologies.",
    description:
      "Application-oriented science questions of the kind seen in Prelims, with clear conceptual explanations.",
    format: "SECTIONAL",
    paper: "GS1",
    difficulty: "MIXED",
    samplePriceRupees: 399,
    sampleCompareAtRupees: 699,
    features: sectionalFeatures,
    tests: [
      topicTest("biology-health", "Biology & Health", "science-tech", "biology-health", 8, 12, "EASY", true),
      topicTest("space-defence", "Space & Defence Technology", "science-tech", "space-defence", 8, 12),
      topicTest("it-emerging-tech", "IT & Emerging Technologies", "science-tech", "it-emerging-tech", 8, 12),
      {
        slug: "science-cumulative",
        title: "Science & Tech — Cumulative Test",
        format: "SECTIONAL",
        paper: "GS1",
        difficulty: "MIXED",
        durationMinutes: 30,
        pick: [["science-tech", "*", 20]],
      },
    ],
  },
  {
    slug: "current-affairs-static",
    title: "Current Affairs (Static-linked) — Free Series",
    summary: "Free tests on institutions, schemes and international organisations.",
    description:
      "A free series linking current-affairs themes to stable static knowledge: schemes, statutory institutions and international organisations.",
    format: "SECTIONAL",
    paper: "GS1",
    difficulty: "MEDIUM",
    samplePriceRupees: 0,
    features: [
      "Completely free",
      "Static-linked current affairs",
      "Explanations included",
      "Counts toward streaks & analytics",
    ],
    tests: [
      topicTest(
        "national-schemes",
        "Government Schemes & Institutions",
        "current-affairs",
        "national-schemes",
        8,
        12,
        "MEDIUM",
        true,
      ),
      topicTest(
        "international-relations",
        "International Relations & Organisations",
        "current-affairs",
        "international-relations",
        8,
        12,
        "MEDIUM",
        true,
      ),
      {
        slug: "current-affairs-cumulative",
        title: "Current Affairs — Cumulative Test",
        format: "SECTIONAL",
        paper: "GS1",
        difficulty: "MEDIUM",
        durationMinutes: 25,
        pick: [["current-affairs", "*", 16]],
        free: true,
      },
    ],
  },
  {
    slug: "csat-sectional",
    title: "CSAT — Section-wise Tests",
    summary: "Reading comprehension, quantitative aptitude and logical reasoning.",
    description:
      "Section-wise CSAT (Paper II) practice. CSAT is qualifying (33%) — these tests help you practise for it.",
    format: "SECTIONAL",
    paper: "CSAT",
    difficulty: "MIXED",
    samplePriceRupees: 349,
    sampleCompareAtRupees: 599,
    features: [
      "Original passages and problems",
      "Step-by-step solutions",
      "Time-per-question analysis",
      "Practice & timed modes",
    ],
    tests: [
      topicTest(
        "reading-comprehension",
        "Reading Comprehension",
        "csat",
        "reading-comprehension",
        8,
        20,
        "MEDIUM",
        true,
      ),
      topicTest("quantitative-aptitude", "Quantitative Aptitude", "csat", "quantitative-aptitude", 15, 30),
      {
        slug: "logical-reasoning",
        title: "Logical Reasoning",
        format: "SECTIONAL",
        paper: "CSAT",
        difficulty: "MEDIUM",
        durationMinutes: 25,
        pick: [["csat", "logical-reasoning", 15]],
      },
      {
        slug: "csat-combined",
        title: "CSAT — Combined Sectional",
        format: "SECTIONAL",
        paper: "CSAT",
        difficulty: "MIXED",
        durationMinutes: 50,
        pick: [
          ["csat", "reading-comprehension", 5],
          ["csat", "quantitative-aptitude", 12],
          ["csat", "logical-reasoning", 8],
        ],
      },
    ],
  },
  {
    slug: "gs-half-length-mocks",
    title: "GS Paper I — Half-length Mock Series",
    summary: "Ten 50-question, 60-minute mocks across the full GS syllabus.",
    description: "Half-length mocks build exam stamina and pacing with a full-syllabus spread at half the length.",
    format: "HALF_LENGTH",
    paper: "GS1",
    difficulty: "MIXED",
    samplePriceRupees: 799,
    sampleCompareAtRupees: 1299,
    features: [
      "Full-syllabus spread",
      "UPSC-style marking (+2 / −0.66)",
      "Leaderboard among platform users",
      "Rank & percentile trends",
    ],
    tests: Array.from({ length: 10 }, (_, i) => ({
      slug: `half-mock-${i + 1}`,
      title: `Half-length Mock ${i + 1}`,
      format: "HALF_LENGTH" as const,
      paper: "GS1" as const,
      difficulty: (i < 3 ? "MEDIUM" : "MIXED") as SeedTest["difficulty"],
      durationMinutes: 60,
      pattern: "gs-half" as const,
      pick: half(GS_FULL_BLUEPRINT),
      free: i === 0,
      publishInDays: i >= 7 ? 7 * (i - 6) : undefined,
    })),
  },
  {
    slug: "gs-full-length-mocks",
    title: "GS Paper I — Full-length Mock Series 2027",
    summary: "Fourteen 100-question, 2-hour mocks on the UPSC Prelims pattern.",
    description:
      "Full-length GS Paper I mocks that follow the configurable exam pattern (100 questions, 120 minutes, +2/−0.66). Later mocks are released on a schedule leading up to Prelims 2027.",
    format: "FULL_LENGTH",
    paper: "GS1",
    difficulty: "HARD",
    samplePriceRupees: 1499,
    sampleCompareAtRupees: 2499,
    features: [
      "Prelims question count, timing and marking",
      "Scheduled releases",
      "Leaderboard with tie-breaking",
      "Subject & topic analytics",
      "Detailed explanations",
    ],
    tests: Array.from({ length: 14 }, (_, i) => ({
      slug: `full-mock-${i + 1}`,
      title: `Full-length Mock ${i + 1}`,
      format: "FULL_LENGTH" as const,
      paper: "GS1" as const,
      difficulty: (i < 4 ? "MEDIUM" : "HARD") as SeedTest["difficulty"],
      durationMinutes: 120,
      pattern: "gs-full" as const,
      pick: GS_FULL_BLUEPRINT,
      free: i === 0,
      publishInDays: i >= 8 ? 14 * (i - 7) : undefined,
    })),
  },
  {
    slug: "csat-full-length-mocks",
    title: "CSAT Paper II — Full-length Mocks",
    summary: "Six 80-question, 2-hour CSAT mocks (+2.5 / −0.83).",
    description: "Full-length CSAT mocks on the Paper II pattern. The series opens in January 2027.",
    format: "FULL_LENGTH",
    paper: "CSAT",
    difficulty: "MIXED",
    samplePriceRupees: 699,
    sampleCompareAtRupees: 1199,
    availableInDays: 40,
    features: [
      "Paper II pattern",
      "Qualifying-score tracker",
      "Time management analysis",
      "Explanations for every item",
    ],
    tests: Array.from({ length: 6 }, (_, i) => ({
      slug: `csat-mock-${i + 1}`,
      title: `CSAT Mock ${i + 1}`,
      format: "FULL_LENGTH" as const,
      paper: "CSAT" as const,
      difficulty: "MIXED" as const,
      durationMinutes: 120,
      pattern: "csat-full" as const,
      pick: [
        ["csat", "reading-comprehension", 8],
        ["csat", "logical-reasoning", 26],
        ["csat", "quantitative-aptitude", 46],
      ] as [string, string, number][],
      free: i === 0,
    })),
  },
];

export const PATTERNS = [
  {
    key: "gs-full",
    name: "GS Paper I — Full length",
    paper: "GS1",
    format: "FULL_LENGTH",
    questionCount: 100,
    durationMinutes: 120,
    marksPerCorrect: "2.00",
    negativeMarks: "0.66",
  },
  {
    key: "gs-half",
    name: "GS Paper I — Half length",
    paper: "GS1",
    format: "HALF_LENGTH",
    questionCount: 50,
    durationMinutes: 60,
    marksPerCorrect: "2.00",
    negativeMarks: "0.66",
  },
  {
    key: "csat-full",
    name: "CSAT Paper II — Full length",
    paper: "CSAT",
    format: "FULL_LENGTH",
    questionCount: 80,
    durationMinutes: 120,
    marksPerCorrect: "2.50",
    negativeMarks: "0.83",
  },
] as const;
