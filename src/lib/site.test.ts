import { describe, expect, it } from "vitest";
import { navItems, site, skills } from "./site";

describe("site config", () => {
  it("uses https for every external link", () => {
    for (const url of Object.values(site.links)) {
      expect(new URL(url).protocol).toBe("https:");
    }
  });

  it("has a plausible email address", () => {
    expect(site.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("keeps skill tiers free of duplicates and overlap", () => {
    const all = [...skills.workingWith, ...skills.exploring];
    expect(new Set(all).size).toBe(all.length);
  });

  it("only links nav items to absolute site paths", () => {
    for (const item of navItems) {
      expect(item.href.startsWith("/")).toBe(true);
    }
  });
});
