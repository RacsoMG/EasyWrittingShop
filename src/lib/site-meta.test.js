import { describe, expect, it } from "vitest";

import { PAGE_META, absoluteUrl } from "@/lib/site-meta";
import { PAGES } from "@/pages.config";
import { createPageUrl } from "@/utils";

describe("site metadata", () => {
  it("covers every routed page with a canonical path that matches its link", () => {
    expect(Object.keys(PAGE_META).sort()).toEqual(Object.keys(PAGES).sort());
    for (const [pageName, meta] of Object.entries(PAGE_META)) {
      expect(createPageUrl(pageName)).toBe(meta.path);
    }
  });

  it("uses the EasyWritingShop brand in every title", () => {
    for (const meta of Object.values(PAGE_META)) {
      expect(meta.title).toContain("EasyWritingShop");
      expect(meta.description.length).toBeGreaterThan(50);
      expect(meta.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("joins origin and path without doubled slashes", () => {
    expect(absoluteUrl("https://example.com/", "/services")).toBe("https://example.com/services");
  });
});

describe("createPageUrl", () => {
  it("maps the landing page to the root and other pages to lowercase paths", () => {
    expect(createPageUrl("Home")).toBe("/");
    expect(createPageUrl("Contact")).toBe("/contact");
  });
});
