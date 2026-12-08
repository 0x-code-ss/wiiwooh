import { describe, expect, it } from "vitest";
import { swingAngle } from "./angle";

describe("swingAngle", () => {
  it("uses screen space: right 0, down +PI/2, left PI, up -PI/2", () => {
    expect(swingAngle(1, 0)).toBeCloseTo(0);
    expect(swingAngle(0, 1)).toBeCloseTo(Math.PI / 2);
    expect(Math.abs(swingAngle(-1, 0))).toBeCloseTo(Math.PI);
    expect(swingAngle(0, -1)).toBeCloseTo(-Math.PI / 2);
  });
});
