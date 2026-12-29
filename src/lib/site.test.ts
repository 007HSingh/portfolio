import { readFileSync } from "node:fs";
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

  it("keeps the skills list free of duplicates", () => {
    expect(new Set(skills).size).toBe(skills.length);
  });

  it("keeps the theme color in sync with the paper token", () => {
    const css = readFileSync("src/styles/tokens.css", "utf8");
    expect(css).toContain("--color-paper: oklch(97.2% 0.006 215)");
    expect(site.themeColor).toBe("#f1f7f8");
    expect(css).toContain("--color-paper: oklch(17% 0.005 285)");
    expect(site.themeColorDark).toBe("#0f0f12");
  });

  it("only links nav items to absolute site paths", () => {
    for (const item of navItems) {
      expect(item.href.startsWith("/")).toBe(true);
    }
  });
});
