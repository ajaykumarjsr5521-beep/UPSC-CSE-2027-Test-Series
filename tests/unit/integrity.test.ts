// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { attachIntegrityGuards } from "@/components/exam/integrity";
import { enterFullscreen, exitFullscreen, fullscreenSupported, isFullscreen } from "@/components/exam/fullscreen";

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

  it("logs leaving fullscreen and ignores the brief blur around a fullscreen change", () => {
    let t = 0;
    const onViolation = vi.fn();
    const onEvent = vi.fn();
    cleanup = attachIntegrityGuards(window, document, {
      onViolation,
      onEvent,
      blurGraceMs: 0,
      fullscreenBlurGraceMs: 1000,
      now: () => t,
    });
    t = 5000;
    document.dispatchEvent(new Event("fullscreenchange"));
    expect(onEvent).toHaveBeenCalledWith("FULLSCREEN_EXIT");
    t = 5500;
    window.dispatchEvent(new Event("blur"));
    expect(onViolation).not.toHaveBeenCalled();
    t = 7000;
    window.dispatchEvent(new Event("blur"));
    expect(onViolation).toHaveBeenCalledWith("WINDOW_BLUR");
  });
});

describe("fullscreen helpers (SPEC-001 FR-11)", () => {
  afterEach(() => {
    Object.defineProperty(document, "fullscreenEnabled", { configurable: true, get: () => false });
    Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => null });
  });

  it("reports support and enters fullscreen from the document element", async () => {
    let fsEl: Element | null = null;
    Object.defineProperty(document, "fullscreenEnabled", { configurable: true, get: () => true });
    Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => fsEl });
    const el = document.documentElement;
    el.requestFullscreen = vi.fn(async () => {
      fsEl = el;
    });
    expect(fullscreenSupported(document)).toBe(true);
    expect(await enterFullscreen(el)).toBe(true);
    expect(isFullscreen(document)).toBe(true);
    document.exitFullscreen = vi.fn(async () => {
      fsEl = null;
    });
    exitFullscreen(document);
    expect(document.exitFullscreen).toHaveBeenCalled();
  });

  it("returns false instead of throwing when the browser refuses", async () => {
    const el = document.documentElement;
    el.requestFullscreen = vi.fn(() => Promise.reject(new TypeError("denied")));
    expect(await enterFullscreen(el)).toBe(false);
  });
});
