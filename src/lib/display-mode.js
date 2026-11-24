/**
 * Display-mode state: "auto" (responsive, default) or "desktop" (forced desktop layout).
 *
 * Why the viewport meta tag: every layout switch in this app comes from Tailwind
 * breakpoints (CSS media queries) evaluated against the layout viewport. Pinning the
 * viewport to a desktop width makes media queries, `window.innerWidth` and
 * `matchMedia` all report a desktop-sized screen, so the genuine desktop layout renders
 * with no duplicated CSS — the same mechanism a mobile browser's "Request desktop site"
 * uses. Pinch-zoom stays enabled.
 *
 * The inline script in index.html applies the stored mode before first paint to avoid a
 * mobile→desktop flash. Keep STORAGE_KEY, DESKTOP_VIEWPORT_WIDTH and the viewport
 * strings in sync with that script.
 */

export const DISPLAY_MODES = Object.freeze({ AUTO: "auto", DESKTOP: "desktop" });

export const DISPLAY_MODE_STORAGE_KEY = "ews-display-mode";

/** Matches Tailwind's `xl` breakpoint, so `container` and every `lg:` rule apply. */
export const DESKTOP_VIEWPORT_WIDTH = 1280;

export const VIEWPORT_CONTENT = Object.freeze({
  [DISPLAY_MODES.AUTO]: "width=device-width, initial-scale=1.0",
  [DISPLAY_MODES.DESKTOP]: `width=${DESKTOP_VIEWPORT_WIDTH}`,
});

/**
 * Narrows an arbitrary value to a known display mode.
 *
 * @param {unknown} value Raw value (e.g. from storage).
 * @returns {"auto"|"desktop"} The mode, falling back to "auto" when invalid.
 */
export function normalizeDisplayMode(value) {
  return value === DISPLAY_MODES.DESKTOP ? DISPLAY_MODES.DESKTOP : DISPLAY_MODES.AUTO;
}

/**
 * Reads the persisted mode. Storage may be blocked (private mode, sandboxed iframes).
 *
 * @param {Storage|undefined} [storage] Injected for tests; defaults to localStorage.
 * @returns {"auto"|"desktop"} The stored mode, or "auto".
 */
export function readDisplayMode(storage = globalThis.localStorage) {
  try {
    return normalizeDisplayMode(storage?.getItem(DISPLAY_MODE_STORAGE_KEY));
  } catch {
    return DISPLAY_MODES.AUTO;
  }
}

/**
 * Persists the mode. "auto" removes the key so no preference is stored by default.
 *
 * @param {"auto"|"desktop"} mode Mode to save.
 * @param {Storage|undefined} [storage] Injected for tests; defaults to localStorage.
 * @returns {boolean} True when the value was saved.
 */
export function writeDisplayMode(mode, storage = globalThis.localStorage) {
  const normalizedMode = normalizeDisplayMode(mode);
  try {
    if (normalizedMode === DISPLAY_MODES.AUTO) {
      storage.removeItem(DISPLAY_MODE_STORAGE_KEY);
    } else {
      storage.setItem(DISPLAY_MODE_STORAGE_KEY, normalizedMode);
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Applies the mode to the document: viewport meta + `data-display-mode` on <html>.
 *
 * @param {"auto"|"desktop"} mode Mode to apply.
 * @param {Document} [doc] Injected for tests; defaults to the global document.
 */
export function applyDisplayMode(mode, doc = globalThis.document) {
  const normalizedMode = normalizeDisplayMode(mode);
  let viewportMeta = doc.querySelector('meta[name="viewport"]');
  if (!viewportMeta) {
    viewportMeta = doc.createElement("meta");
    viewportMeta.setAttribute("name", "viewport");
    doc.head.appendChild(viewportMeta);
  }
  viewportMeta.setAttribute("content", VIEWPORT_CONTENT[normalizedMode]);
  doc.documentElement.dataset.displayMode = normalizedMode;
}
