"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * WI-038: Next.js keeps the shared layout across in-app navigation, so a banner it rendered earlier
 * ("Please verify your email") can outlive the fact it reports. Rendering this once re-fetches every
 * segment, layouts included. Only use it on pages whose render has no side effects.
 */
export function RefreshLayoutOnce() {
  const router = useRouter();
  useEffect(() => {
    router.refresh();
  }, [router]);
  return null;
}
