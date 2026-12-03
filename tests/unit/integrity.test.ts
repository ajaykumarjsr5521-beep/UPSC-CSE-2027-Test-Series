// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { attachIntegrityGuards } from "@/components/exam/integrity";

function setVisibility(state: "visible" | "hidden") {
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => state });
}

describe("exam integrity guards (tab-switch termination trigger)", () => {
  let cleanup: (() => void) | null = null;
  afterEach(() => {
    cleanup?.();
    setVisibility("visible");
  });

  it("fires a violation exactly once when the page becomes hidden", () => {
    const onViolation = vi.fn();
    cleanup = attachIntegrityGuards(window, document, { onViolation, onEvent: vi.fn() });
    setVisibility("hidden");
    document.dispatchEvent(new Event("visibilitychange"));
    document.dispatchEvent(new Event("visibilitychange"));
    window.dispatchEvent(new Event("blur"));
    expect(onViolation).toHaveBeenCalledTimes(1);
    expect(onViolation).toHaveBeenCalledWith("VISIBILITY_HIDDEN");
  });

  it("treats window blur (switching window/app) as a violation after the grace period", () => {
    let t = 0;
    const onViolation = vi.fn();
    cleanup = attachIntegrityGuards(window, document, {
      onViolation,
      onEvent: vi.fn(),
      blurGraceMs: 1000,
      now: () => t,
    });
    window.dispatchEvent(new Event("blur"));
    expect(onViolation).not.toHaveBeenCalled();
    t = 5000;
    window.dispatchEvent(new Event("blur"));
    expect(onViolation).toHaveBeenCalledWith("WINDOW_BLUR");
  });

  it("does not fire when the page stays visible", () => {
    const onViolation = vi.fn();
    cleanup = attachIntegrityGuards(window, document, { onViolation, onEvent: vi.fn() });
    setVisibility("visible");
    document.dispatchEvent(new Event("visibilitychange"));
    expect(onViolation).not.toHaveBeenCalled();
  });

  it("blocks copy, context menu and print shortcuts and reports them (throttled)", () => {
    const onEvent = vi.fn();
    cleanup = attachIntegrityGuards(window, document, { onViolation: vi.fn(), onEvent });
    const copy = new Event("copy", { cancelable: true });
    document.dispatchEvent(copy);
    expect(copy.defaultPrevented).toBe(true);
    document.dispatchEvent(new Event("copy", { cancelable: true }));
    const ctx = new Event("contextmenu", { cancelable: true });
    document.dispatchEvent(ctx);
    expect(ctx.defaultPrevented).toBe(true);
    const print = new KeyboardEvent("keydown", { key: "p", ctrlKey: true, cancelable: true });
    document.dispatchEvent(print);
    expect(print.defaultPrevented).toBe(true);
    expect(onEvent.mock.calls.map((c) => c[0])).toEqual(["COPY_BLOCKED", "CONTEXT_MENU_BLOCKED", "PRINT_BLOCKED"]);
  });

  it("stops listening after cleanup", () => {
    const onViolation = vi.fn();
    const c = attachIntegrityGuards(window, document, { onViolation, onEvent: vi.fn() });
    c();
    setVisibility("hidden");
    document.dispatchEvent(new Event("visibilitychange"));
    expect(onViolation).not.toHaveBeenCalled();
  });
});
