"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Re-fetches server data on an interval (e.g. while a payment is PENDING). Stops after `maxTries`. */
export function AutoRefresh({ intervalMs = 15000, maxTries = 20 }: { intervalMs?: number; maxTries?: number }) {
  const router = useRouter();
  useEffect(() => {
    let tries = 0;
    const t = setInterval(() => {
      tries++;
      if (tries > maxTries) return clearInterval(t);
      if (document.visibilityState === "visible") router.refresh();
    }, intervalMs);
    return () => clearInterval(t);
  }, [router, intervalMs, maxTries]);
  return null;
}
