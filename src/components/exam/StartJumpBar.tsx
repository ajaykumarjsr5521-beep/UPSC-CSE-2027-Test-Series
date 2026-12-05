"use client";

import { useEffect, useState } from "react";

/**
 * Phones only: a pinned "Start test" shortcut that scrolls to the start form, hidden once the form is
 * on screen (WI-032). It sits above the bottom tab bar. It never starts the test itself: consent comes first.
 */
export function StartJumpBar({ targetId }: { targetId: string }) {
  const [targetVisible, setTargetVisible] = useState(true);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setTargetVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [targetId]);

  if (targetVisible) return null;
  return (
    <div className="fixed inset-x-0 bottom-16 z-10 px-4 pb-[env(safe-area-inset-bottom)] md:hidden">
      <a
        href={`#${targetId}`}
        className="btn-primary w-full py-3 text-base shadow-lg"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        Ready? Start test ↓
      </a>
    </div>
  );
}
