import type { SeedDifficulty, SeedQuestion } from "./types";

/**
 * Deterministic generator for ORIGINAL CSAT quantitative-aptitude and number-series
 * questions. Every answer is computed, so keys are correct by construction.
 */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Gen = (r: () => number) => {
  stem: string;
  answer: number;
  unit?: string;
  explanation: string;
  difficulty: SeedDifficulty;
  decimals?: number;
};

const pick = <T>(r: () => number, arr: T[]) => arr[Math.floor(r() * arr.length)];
const int = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));

const gens: Gen[] = [
  (r) => {
    const a = pick(r, [10, 20, 25, 30, 40]);
    const b = pick(r, [10, 20, 25, 30]);
    const net = a - b - (a * b) / 100;
    return {
      stem: `The price of an article is first increased by ${a}% and then decreased by ${b}%. What is the net percentage change in its price? (Negative means a decrease.)`,
      answer: net,
      unit: "%",
      decimals: 1,
      difficulty: "MEDIUM",
      explanation: `Net change = a − b − ab/100 = ${a} − ${b} − (${a}×${b})/100 = ${net}%.`,
    };
  },
  (r) => {
    const p = pick(r, [4000, 5000, 6000, 8000, 12000, 15000]);
    const rate = pick(r, [5, 6, 8, 10, 12]);
    const t = int(r, 2, 5);
    const si = (p * rate * t) / 100;
    return {
      stem: `What is the simple interest on Rs ${p} at ${rate}% per annum for ${t} years?`,
      answer: si,
      unit: "Rs",
      difficulty: "EASY",
      explanation: `SI = P × R × T / 100 = ${p} × ${rate} × ${t} / 100 = Rs ${si}.`,
    };
  },
  (r) => {
    const v = pick(r, [36, 54, 72, 90, 108]);
    const ms = (v * 5) / 18;
    const t = int(r, 8, 20);
    const len = ms * t;
    return {
      stem: `A train running at ${v} km/h crosses a stationary pole in ${t} seconds. What is the length of the train (in metres)?`,
      answer: len,
      unit: "m",
      difficulty: "EASY",
      explanation: `${v} km/h = ${v} × 5/18 = ${ms} m/s. Length = speed × time = ${ms} × ${t} = ${len} m.`,
    };
  },
  (r) => {
    const pairs: [number, number][] = [
      [12, 24],
      [10, 15],
      [20, 30],
      [6, 12],
      [18, 36],
      [12, 36],
      [15, 30],
      [24, 40],
    ];
    const [x, y] = pick(r, pairs);
    const together = (x * y) / (x + y);
    return {
      stem: `A can complete a piece of work in ${x} days and B can complete the same work in ${y} days. Working together, in how many days will they complete the work?`,
      answer: together,
      unit: "days",
      decimals: 1,
      difficulty: "MEDIUM",
      explanation: `Combined daily work = 1/${x} + 1/${y} = ${x + y}/${x * y}. Days = ${x * y}/${x + y} = ${together}.`,
    };
  },
  (r) => {
    const a = int(r, 2, 7);
    const b = int(r, 2, 9);
    const k = pick(r, [50, 100, 120, 150, 200]);
    const total = (a + b) * k;
    return {
      stem: `Rs ${total} is divided between P and Q in the ratio ${a} : ${b}. What is Q's share (in Rs)?`,
      answer: b * k,
      unit: "Rs",
      difficulty: "EASY",
      explanation: `Q's share = ${b}/(${a}+${b}) × ${total} = ${b * k}.`,
    };
  },
  (r) => {
    const cp = pick(r, [200, 250, 400, 500, 800, 1000]);
    const pr = pick(r, [10, 12, 15, 20, 25, 30]);
    const sp = cp + (cp * pr) / 100;
    return {
      stem: `A shopkeeper buys an item for Rs ${cp} and sells it for Rs ${sp}. What is the profit percentage?`,
      answer: pr,
      unit: "%",
      difficulty: "EASY",
      explanation: `Profit = ${sp} − ${cp} = ${sp - cp}. Profit % = ${sp - cp}/${cp} × 100 = ${pr}%.`,
    };
  },
  (r) => {
    const n = int(r, 5, 7);
    const base = int(r, 20, 40);
    const nums = Array.from({ length: n }, (_, i) => base + i * int(r, 1, 3) + int(r, 0, 4));
    const sum = nums.reduce((s, v) => s + v, 0);
    const avg = Math.round((sum / n) * 100) / 100;
    return {
      stem: `What is the average of the following numbers: ${nums.join(", ")}?`,
      answer: avg,
      decimals: 2,
      difficulty: "EASY",
      explanation: `Sum = ${sum}; count = ${n}; average = ${sum}/${n} = ${avg}.`,
    };
  },
  (r) => {
    const a = pick(r, [12, 15, 18, 20, 24]);
    const b = pick(r, [16, 18, 30, 36, 40]);
    const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x);
    const l = (a * b) / gcd(a, b);
    return {
      stem: `Two bells ring at intervals of ${a} minutes and ${b} minutes respectively. If they ring together at 9:00 a.m., after how many minutes will they next ring together?`,
      answer: l,
      unit: "minutes",
      difficulty: "MEDIUM",
      explanation: `They ring together after LCM(${a}, ${b}) = ${l} minutes.`,
    };
  },
  (r) => {
    const x = int(r, 3, 6);
    const y = x + int(r, 1, 3);
    const k = int(r, 3, 6);
    const yrs = int(r, 4, 8);
    // present ages x*k and y*k; after yrs
    return {
      stem: `The present ages of A and B are in the ratio ${x} : ${y}. If B is ${(y - x) * k} years older than A, what will be A's age after ${yrs} years?`,
      answer: x * k + yrs,
      unit: "years",
      difficulty: "MEDIUM",
      explanation: `Difference (${y}−${x}) parts = ${(y - x) * k} years, so 1 part = ${k}. A is now ${x * k}; after ${yrs} years A will be ${x * k + yrs}.`,
    };
  },
  (r) => {
    const p = pick(r, [10000, 20000, 25000, 40000]);
    const rate = pick(r, [10, 20]);
    const ci = Math.round(p * ((1 + rate / 100) ** 2 - 1));
    return {
      stem: `What is the compound interest on Rs ${p} for 2 years at ${rate}% per annum, compounded annually?`,
      answer: ci,
      unit: "Rs",
      difficulty: "HARD",
      explanation: `Amount = ${p} × (1 + ${rate}/100)² = ${p + ci}. CI = ${p + ci} − ${p} = Rs ${ci}.`,
    };
  },
  (r) => {
    const s1 = pick(r, [30, 40, 60]);
    const s2 = pick(
      r,
      [20, 40, 60, 90].filter((v) => v !== s1),
    );
    const avg = Math.round(((2 * s1 * s2) / (s1 + s2)) * 100) / 100;
    return {
      stem: `A car travels from X to Y at ${s1} km/h and returns from Y to X at ${s2} km/h along the same route. What is its average speed for the whole journey (km/h)?`,
      answer: avg,
      unit: "km/h",
      decimals: 2,
      difficulty: "HARD",
      explanation: `For equal distances, average speed = 2ab/(a+b) = 2×${s1}×${s2}/(${s1}+${s2}) = ${avg} km/h.`,
    };
  },
];

const seriesGens: Gen[] = [
  (r) => {
    const a = int(r, 2, 15);
    const d = int(r, 3, 9);
    const terms = Array.from({ length: 5 }, (_, i) => a + i * d);
    return {
      stem: `Find the next term in the series: ${terms.join(", ")}, ?`,
      answer: a + 5 * d,
      difficulty: "EASY",
      explanation: `Each term increases by ${d}; next = ${terms[4]} + ${d} = ${a + 5 * d}.`,
    };
  },
  (r) => {
    const a = int(r, 1, 4);
    const q = pick(r, [2, 3]);
    const terms = Array.from({ length: 5 }, (_, i) => a * q ** i);
    return {
      stem: `Find the next term in the series: ${terms.join(", ")}, ?`,
      answer: a * q ** 5,
      difficulty: "EASY",
      explanation: `Each term is multiplied by ${q}; next = ${terms[4]} × ${q} = ${a * q ** 5}.`,
    };
  },
  (r) => {
    const a = int(r, 1, 6);
    const terms = Array.from({ length: 5 }, (_, i) => (a + i) ** 2 + (a + i));
    const n = a + 5;
    return {
      stem: `Find the next term in the series: ${terms.join(", ")}, ?`,
      answer: n * n + n,
      difficulty: "HARD",
      explanation: `Terms are n² + n for n = ${a}, ${a + 1}, …; next (n = ${n}) = ${n * n + n}.`,
    };
  },
  (r) => {
    const a = int(r, 2, 10);
    const terms = [a];
    for (let i = 1; i < 5; i++) terms.push(terms[i - 1] + i * 2);
    return {
      stem: `Find the next term in the series: ${terms.join(", ")}, ?`,
      answer: terms[4] + 10,
      difficulty: "MEDIUM",
      explanation: `Differences are 2, 4, 6, 8, so the next difference is 10: ${terms[4]} + 10 = ${terms[4] + 10}.`,
    };
  },
  (r) => {
    const a = int(r, 2, 6);
    const terms = [a];
    for (let i = 1; i < 5; i++) terms.push(terms[i - 1] * 2 + 1);
    return {
      stem: `Find the next term in the series: ${terms.join(", ")}, ?`,
      answer: terms[4] * 2 + 1,
      difficulty: "MEDIUM",
      explanation: `Each term = previous × 2 + 1; next = ${terms[4]} × 2 + 1 = ${terms[4] * 2 + 1}.`,
    };
  },
];

function fmt(v: number, decimals = 0, unit?: string) {
  const s = decimals ? String(Math.round(v * 10 ** decimals) / 10 ** decimals) : String(Math.round(v));
  if (!unit) return s;
  if (unit === "Rs") return `Rs ${s}`;
  if (unit === "%") return `${s}%`;
  return `${s} ${unit}`;
}

function build(prefix: string, topic: string, generators: Gen[], count: number, seed: number): SeedQuestion[] {
  const r = rng(seed);
  const out: SeedQuestion[] = [];
  const seen = new Set<string>();
  let guard = 0;
  while (out.length < count && guard++ < count * 50) {
    const g = generators[out.length % generators.length](r);
    if (seen.has(g.stem)) continue;
    seen.add(g.stem);
    const step = g.decimals ? Math.max(1, Math.abs(g.answer) * 0.1) : Math.max(1, Math.round(Math.abs(g.answer) * 0.1));
    const deltas = [-2, -1, 1, 2, 3].sort(() => r() - 0.5);
    const values = new Set<string>([fmt(g.answer, g.decimals, g.unit)]);
    for (const d of deltas) {
      if (values.size >= 4) break;
      const v = g.answer + d * step;
      if (g.unit !== "%" && v <= 0) continue;
      values.add(fmt(v, g.decimals, g.unit));
    }
    if (values.size < 4) continue;
    const correctText = fmt(g.answer, g.decimals, g.unit);
    const options = [...values].slice(0, 4);
    const pos = Math.floor(r() * 4);
    const others = options.filter((o) => o !== correctText);
    others.splice(pos, 0, correctText);
    out.push({
      key: `${prefix}-${String(out.length + 1).padStart(3, "0")}`,
      subject: "csat",
      topic,
      difficulty: g.difficulty,
      stem: g.stem,
      choices: others.slice(0, 4) as [string, string, string, string],
      correct: pos as 0 | 1 | 2 | 3,
      explanation: g.explanation,
    });
  }
  return out;
}

export const generatedQuant = build("csa-qnt", "quantitative-aptitude", gens, 66, 2027);
export const generatedSeries = build("csa-ser", "logical-reasoning", seriesGens, 20, 1947);
