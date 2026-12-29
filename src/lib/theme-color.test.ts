import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { oklchToHex, paperColors } from "./theme-color";

const tokens = readFileSync("src/styles/tokens.css", "utf8");

describe("theme colour", () => {
  it("converts the ends of the lightness range", () => {
    expect(oklchToHex(1, 0, 0)).toBe("#ffffff");
    expect(oklchToHex(0, 0, 0)).toBe("#000000");
  });

  it("reads a light and a darker paper from the tokens", () => {
    const { light, dark } = paperColors(tokens);
    expect(parseInt(light.slice(1), 16)).toBeGreaterThan(
      parseInt(dark.slice(1), 16)
    );
  });

  it("fails loudly when a token is missing", () => {
    expect(() => paperColors("")).toThrow();
  });
});
