import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isDark, parseTheme, THEME_INIT_SCRIPT } from "@/lib/theme";

/** Solid fills (white text on them) and surfaces that are already dark: they look right in both themes. */
const SAME_IN_BOTH = new Set(
  (
    "text-white text-brand-50 text-brand-100 text-slate-100 text-slate-300 " +
    "bg-brand-600 bg-brand-700 bg-emerald-300 bg-emerald-500 bg-emerald-600 bg-purple-600 bg-amber-400 bg-amber-500 " +
    "bg-red-500 bg-red-600 bg-red-600/95 bg-slate-400 bg-slate-500 bg-slate-800 bg-slate-900 bg-slate-900/40 " +
    "bg-slate-900/50 bg-slate-900/80 bg-sky-900 hover:bg-white/10 border-white/40 border-slate-500 border-slate-800 " +
    "border-amber-400 border-amber-500 border-brand-600 border-brand-700 border-emerald-600 border-red-500 " +
    "border-red-600 hover:border-brand-600 ring-brand-600"
  ).split(" "),
);

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) ? [p] : [];
  });
}

describe("dark theme (WI-037)", () => {
  it("maps every colour class the components use, or lists it as the same in both themes", () => {
    const css = readFileSync("src/app/theme-dark.css", "utf8");
    const re =
      /(?<=^|[\s"'`{])(?:[a-z]+:)?(?:bg|text|border|divide|ring)-(?:white|black|slate|brand|emerald|red|amber|purple|sky)(?:-\d+)?(?:\/\d+)?(?=[\s"'`}]|$)/gm;
    const used = new Set(files("src").flatMap((f) => readFileSync(f, "utf8").match(re) ?? []));
    const selector = (c: string) => "." + c.replace(/[:/]/g, (m) => "\\" + m);
    // A selector counts when followed by a separator, so .bg-slate-50 does not count for .bg-slate-500.
    const mapped = (c: string) => [" ", ",", ":", "{"].some((end) => css.includes(selector(c) + end));
    const missing = [...used].filter((c) => !SAME_IN_BOTH.has(c) && !mapped(c));
    expect(missing).toEqual([]);
  });

  it("follows the stored choice, or the system when there is none", () => {
    expect(parseTheme("dark")).toBe("dark");
    expect(parseTheme("nonsense")).toBe("system");
    expect(parseTheme(null)).toBe("system");
    expect(isDark("system", true)).toBe(true);
    expect(isDark("light", true)).toBe(false);
    expect(isDark("dark", false)).toBe(true);
  });

  it("the head script sets the class from storage and never throws", () => {
    const run = (stored: string | null, systemDark: boolean, storageThrows = false) => {
      const classes = new Set<string>();
      const fn = new Function("localStorage", "matchMedia", "document", THEME_INIT_SCRIPT);
      fn(
        {
          getItem: () => {
            if (storageThrows) throw new Error("blocked");
            return stored;
          },
        },
        () => ({ matches: systemDark }),
        {
          documentElement: {
            classList: { toggle: (c: string, on: boolean) => (on ? classes.add(c) : classes.delete(c)) },
          },
        },
      );
      return classes.has("dark");
    };
    expect(run(null, true)).toBe(true);
    expect(run("light", true)).toBe(false);
    expect(run("dark", false)).toBe(true);
    expect(run(null, false, true)).toBe(false);
  });
});
