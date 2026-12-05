/**
 * Light / dark theme (WI-037). The choice lives in localStorage on this device only: it is a display preference,
 * so it needs no account, cookie or server round trip. "system" follows the device setting.
 */
export const THEME_KEY = "arjuna-theme";
export const THEMES = ["system", "light", "dark"] as const;
export type ThemeChoice = (typeof THEMES)[number];

export function parseTheme(v: string | null | undefined): ThemeChoice {
  return v === "light" || v === "dark" ? v : "system";
}

export function isDark(choice: ThemeChoice, systemDark: boolean) {
  return choice === "dark" || (choice === "system" && systemDark);
}

/**
 * Runs in <head> before first paint, so a dark-theme page never flashes white. Kept tiny and self-contained:
 * it cannot import anything. Failures (storage blocked) fall back to the system setting.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var c=localStorage.getItem(${JSON.stringify(THEME_KEY)});var d=c==="dark"||(c!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;
