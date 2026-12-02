"use client";

import { useEffect, useState } from "react";

/** Hidden timezone field defaulting to the browser's IANA zone (used for streaks and reminders). */
export default function TimezoneInput() {
  const [tz, setTz] = useState("Asia/Kolkata");
  useEffect(() => {
    try {
      const z = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (z) setTz(z);
    } catch {
      /* keep default */
    }
  }, []);
  return <input type="hidden" name="timezone" value={tz} />;
}
