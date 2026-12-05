"use client";

import { useSyncExternalStore } from "react";
import { isDark, parseTheme, THEME_KEY, THEMES, type ThemeChoice } from "@/lib/theme";

const CHANGE = "arjuna-theme-change";
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function read(): ThemeChoice {
  try {
    return parseTheme(localStorage.getItem(THEME_KEY));
  } catch {
    return "system";
  }
}

function apply(choice: ThemeChoice) {
  document.documentElement.classList.toggle("dark", isDark(choice, media().matches));
}

function subscribe(onChange: () => void) {
  // Another tab changed the choice, this tab did, or the device switched light/dark while on "system".
  const sync = () => {
    apply(read());
    onChange();
  };
  window.addEventListener("storage", sync);
  window.addEventListener(CHANGE, sync);
  const mq = media();
  mq.addEventListener("change", sync);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(CHANGE, sync);
    mq.removeEventListener("change", sync);
  };
}

const LABEL: Record<ThemeChoice, string> = { system: "System", light: "Light", dark: "Dark" };

/** System / Light / Dark switch (WI-037). The server renders "System"; the stored choice shows after hydration. */
export function ThemeSwitch({ className = "" }: { className?: string }) {
  const choice = useSyncExternalStore(subscribe, read, () => "system" as ThemeChoice);

  const choose = (c: ThemeChoice) => {
    try {
      if (c === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, c);
    } catch {
      // Storage blocked: the choice still applies to this page.
    }
    apply(c);
    window.dispatchEvent(new Event(CHANGE));
  };

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={`inline-flex rounded-md border border-slate-300 p-0.5 text-xs ${className}`}
    >
      {THEMES.map((t) => (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={choice === t}
          onClick={() => choose(t)}
          className={`rounded px-2.5 py-1 font-medium ${choice === t ? "bg-slate-200 text-slate-900" : "text-slate-600 hover:bg-slate-100"}`}
        >
          {LABEL[t]}
        </button>
      ))}
    </div>
  );
}
