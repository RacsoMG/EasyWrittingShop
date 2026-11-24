import { beforeEach, describe, expect, it } from "vitest";

import {
  DISPLAY_MODE_STORAGE_KEY,
  DISPLAY_MODES,
  VIEWPORT_CONTENT,
  applyDisplayMode,
  normalizeDisplayMode,
  readDisplayMode,
  writeDisplayMode,
} from "@/lib/display-mode";

const throwingStorage = {
  getItem: () => {
    throw new Error("SecurityError");
  },
  setItem: () => {
    throw new Error("QuotaExceededError");
  },
  removeItem: () => {
    throw new Error("SecurityError");
  },
};

describe("normalizeDisplayMode", () => {
  it.each([null, undefined, "", "mobile", "DESKTOP", 42, {}])(
    "falls back to auto for invalid value %p",
    (value) => {
      expect(normalizeDisplayMode(value)).toBe(DISPLAY_MODES.AUTO);
    },
  );

  it("keeps desktop", () => {
    expect(normalizeDisplayMode("desktop")).toBe(DISPLAY_MODES.DESKTOP);
  });
});

describe("readDisplayMode / writeDisplayMode", () => {
  beforeEach(() => localStorage.clear());

  it("defaults to auto with no saved preference", () => {
    expect(readDisplayMode()).toBe(DISPLAY_MODES.AUTO);
  });

  it("round-trips desktop", () => {
    expect(writeDisplayMode(DISPLAY_MODES.DESKTOP)).toBe(true);
    expect(readDisplayMode()).toBe(DISPLAY_MODES.DESKTOP);
  });

  it("removes the key when switching back to auto", () => {
    writeDisplayMode(DISPLAY_MODES.DESKTOP);
    writeDisplayMode(DISPLAY_MODES.AUTO);
    expect(localStorage.getItem(DISPLAY_MODE_STORAGE_KEY)).toBeNull();
  });

  it("ignores a tampered stored value", () => {
    localStorage.setItem(DISPLAY_MODE_STORAGE_KEY, "<script>");
    expect(readDisplayMode()).toBe(DISPLAY_MODES.AUTO);
  });

  it("survives blocked storage", () => {
    expect(readDisplayMode(throwingStorage)).toBe(DISPLAY_MODES.AUTO);
    expect(writeDisplayMode(DISPLAY_MODES.DESKTOP, throwingStorage)).toBe(false);
  });

  it("survives missing storage", () => {
    expect(readDisplayMode(undefined)).toBe(DISPLAY_MODES.AUTO);
  });
});

describe("applyDisplayMode", () => {
  beforeEach(() => {
    document.head.innerHTML =
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">';
    delete document.documentElement.dataset.displayMode;
  });

  const viewportContent = () =>
    document.querySelector('meta[name="viewport"]').getAttribute("content");

  it("pins the viewport to desktop width in desktop mode", () => {
    applyDisplayMode(DISPLAY_MODES.DESKTOP);
    expect(viewportContent()).toBe(VIEWPORT_CONTENT.desktop);
    expect(document.documentElement.dataset.displayMode).toBe("desktop");
  });

  it("restores device-width in auto mode", () => {
    applyDisplayMode(DISPLAY_MODES.DESKTOP);
    applyDisplayMode(DISPLAY_MODES.AUTO);
    expect(viewportContent()).toBe(VIEWPORT_CONTENT.auto);
    expect(document.documentElement.dataset.displayMode).toBe("auto");
  });

  it("never disables user zoom", () => {
    Object.values(VIEWPORT_CONTENT).forEach((content) => {
      expect(content).not.toMatch(/user-scalable|maximum-scale/);
    });
  });

  it("creates the viewport meta when missing", () => {
    document.head.innerHTML = "";
    applyDisplayMode(DISPLAY_MODES.DESKTOP);
    expect(viewportContent()).toBe(VIEWPORT_CONTENT.desktop);
  });
});
