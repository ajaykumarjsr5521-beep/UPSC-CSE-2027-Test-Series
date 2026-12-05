/**
 * Thin wrappers over the Fullscreen API, including the `webkit` prefix older Safari and iPadOS use.
 * Fullscreen is a deterrent (SPEC-001 FR-11): the user can always leave it with Esc, and some
 * browsers (iPhone Safari) do not offer it for pages at all, so callers must handle `false`.
 */
type WebkitDocument = Document & {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };

export function fullscreenSupported(doc: Document): boolean {
  const d = doc as WebkitDocument;
  return Boolean(d.fullscreenEnabled || d.webkitFullscreenEnabled);
}

export function isFullscreen(doc: Document): boolean {
  const d = doc as WebkitDocument;
  return Boolean(d.fullscreenElement || d.webkitFullscreenElement);
}

/** Must be called from a user gesture (a click). Resolves to whether fullscreen was entered. */
export async function enterFullscreen(el: HTMLElement): Promise<boolean> {
  const e = el as WebkitElement;
  try {
    if (e.requestFullscreen) await e.requestFullscreen({ navigationUI: "hide" });
    else if (e.webkitRequestFullscreen) await e.webkitRequestFullscreen();
    else return false;
  } catch {
    return false;
  }
  return isFullscreen(el.ownerDocument);
}

export function exitFullscreen(doc: Document): void {
  if (!isFullscreen(doc)) return;
  const d = doc as WebkitDocument;
  try {
    const p = d.exitFullscreen ? d.exitFullscreen() : d.webkitExitFullscreen?.();
    if (p && typeof p.catch === "function") p.catch(() => undefined);
  } catch {
    /* already exited */
  }
}

/** Subscribe to fullscreen changes (both event names). Returns an unsubscribe function. */
export function onFullscreenChange(doc: Document, cb: () => void): () => void {
  doc.addEventListener("fullscreenchange", cb);
  doc.addEventListener("webkitfullscreenchange", cb);
  return () => {
    doc.removeEventListener("fullscreenchange", cb);
    doc.removeEventListener("webkitfullscreenchange", cb);
  };
}
