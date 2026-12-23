import { describe, expect, it } from "vitest";
import { companionPose, type PoseInput } from "./companion";

const base: PoseInput = {
  scrollY: 0,
  viewportHeight: 800,
  board: { x: 1000, y: 300, size: 36 },
  stack: { x: 120, y: 400, size: 64 },
  jump: { start: 100, end: 900 },
  exit: { start: 2400, end: 2800 },
};

const at = (scrollY: number) => companionPose({ ...base, scrollY });

describe("companion pose", () => {
  it("rests on the board before the jump", () => {
    expect(at(0)).toEqual({
      x: 1000,
      y: 300,
      size: 36,
      rotate: -0,
      opacity: 1,
    });
    expect(at(100).x).toBe(1000);
  });

  it("stands beside the list from the end of the jump to the exit", () => {
    for (const scroll of [900, 1500, 2400]) {
      const pose = at(scroll);
      expect(pose.x).toBeCloseTo(120);
      expect(pose.y).toBeCloseTo(400);
      expect(pose.size).toBeCloseTo(64);
      expect(pose.opacity).toBe(1);
    }
  });

  it("moves steadily from the board toward the list", () => {
    let previous = at(100).x;
    for (let scroll = 150; scroll <= 900; scroll += 50) {
      const x = at(scroll).x;
      expect(x).toBeLessThanOrEqual(previous);
      previous = x;
    }
  });

  it("leaps in an arc, above the straight line between the two spots", () => {
    const middle = at(500);
    const straight = (300 + 400) / 2;
    expect(middle.y).toBeLessThan(straight - 20);
    expect(middle.rotate).toBeLessThan(0);
  });

  it("fades out and rides up with the page after the last row", () => {
    expect(at(2400).opacity).toBe(1);
    expect(at(2600).opacity).toBeCloseTo(0.5);
    expect(at(2800).opacity).toBe(0);
    expect(at(2600).y).toBeLessThan(at(2500).y);
  });

  it("returns exactly the same pose when scrolling back up", () => {
    const down = [100, 400, 900, 2500, 2900].map(at);
    const up = [2900, 2500, 900, 400, 100].map(at).reverse();
    expect(up).toEqual(down);
  });

  it("stays finite when the ranges collapse", () => {
    const pose = companionPose({
      ...base,
      scrollY: 500,
      jump: { start: 500, end: 500 },
      exit: { start: 500, end: 500 },
    });
    for (const value of Object.values(pose))
      expect(Number.isFinite(value)).toBe(true);
  });
});
