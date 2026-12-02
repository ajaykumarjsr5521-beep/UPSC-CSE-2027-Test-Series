"use client";

import { useSyncExternalStore } from "react";

const DEFAULT_TIMEZONE = "Asia/Kolkata";

// The browser's zone does not change while the page is open, so there is nothing to subscribe to.
const subscribe = () => () => {};

function browserTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_TIMEZONE;
  } catch {
    return DEFAULT_TIMEZONE;
  }
}

/**
 * Hidden timezone field defaulting to the browser's IANA zone (used for streaks and reminders).
 * The server renders the default; after hydration the client renders the browser's zone.
 */
export default function TimezoneInput() {
  const tz = useSyncExternalStore(subscribe, browserTimeZone, () => DEFAULT_TIMEZONE);
  return <input type="hidden" name="timezone" value={tz} />;
}
