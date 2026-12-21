import { describe, expect, it } from "vitest";
import { area, inset, pieceGeometry, tearPieceNames, tearShapes } from "./tear";

describe("tear geometry", () => {
  it("cuts the cover into two lips and four petals", () => {
    expect(tearPieceNames).toHaveLength(6);
  });

  it("is identical on every call", () => {
    expect(JSON.stringify(tearShapes())).toBe(JSON.stringify(tearShapes()));
  });

  it("gives every piece a real area", () => {
    for (const name of tearPieceNames) {
      expect(Math.abs(area(pieceGeometry(name)))).toBeGreaterThan(1000);
    }
  });

  it("shrinks a piece when it is inset", () => {
    for (const name of tearPieceNames) {
      const points = pieceGeometry(name);
      expect(Math.abs(area(inset(points, 4)))).toBeLessThan(
        Math.abs(area(points))
      );
    }
  });

  it("covers the whole sheet with the four petals and two lips", () => {
    const total = tearPieceNames.reduce(
      (sum, name) => sum + Math.abs(area(pieceGeometry(name))),
      0
    );
    // 4800 by 3000 sheet, give or take the ragged seams
    expect(total).toBeGreaterThan(4800 * 3000 * 0.97);
    expect(total).toBeLessThan(4800 * 3000 * 1.03);
  });
});
