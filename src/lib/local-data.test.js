import { beforeEach, describe, expect, it } from "vitest";

import { getFeaturedProjects, getProjects, getServices } from "@/lib/local-data";

describe("static site content", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("returns only active services in display order", async () => {
    const services = await getServices();

    expect(services.length).toBeGreaterThan(0);
    expect(services.every((service) => service.is_active)).toBe(true);
    expect(services.map((service) => service.order)).toEqual(
      [...services.map((service) => service.order)].sort((a, b) => a - b),
    );
  });

  it("gives the CBT study a working image and descriptive alt text", async () => {
    const projects = await getFeaturedProjects();
    const cbtStudy = projects.find((project) => project.title === "Clinical Psychology: CBT Outcomes Study");

    expect(cbtStudy.image_url).toBe("https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800&q=80");
    expect(cbtStudy.image_alt).toMatch(/cognitive behavioral therapy/i);
  });

  it("never reads from or writes to the visitor's browser storage", async () => {
    window.localStorage.setItem("easywritingshop_content", JSON.stringify({ projects: [{ title: "Injected" }] }));

    const projects = await getProjects();

    expect(projects.some((project) => project.title === "Injected")).toBe(false);
    expect(window.localStorage.length).toBe(1);
  });
});
