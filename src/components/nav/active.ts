/** Which nav section a path belongs to, so the current page is highlighted (WI-032). */
export type NavKey = "dashboard" | "tests" | "plan" | "notebook" | "analysis";

const SECTIONS: [NavKey, string[]][] = [
  ["dashboard", ["/dashboard"]],
  ["tests", ["/series", "/tests", "/my-tests", "/results", "/leaderboard"]],
  ["plan", ["/study-plan"]],
  ["notebook", ["/notebook"]],
  ["analysis", ["/analytics"]],
];

export function activeSection(pathname: string | null): NavKey | null {
  if (!pathname) return null;
  for (const [key, prefixes] of SECTIONS) {
    if (prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return key;
  }
  return null;
}
