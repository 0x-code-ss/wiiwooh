import { describe, expect, it } from "vitest";
import { InputAction, InputPointer, RoomCode } from "./schemas";

describe("schemas", () => {
  it("accepts a valid fire and rejects out-of-range or extra fields", () => {
    expect(InputAction.safeParse({ kind: "fire", seq: 1, x: 0.2, y: -0.4 }).success).toBe(true);
    expect(InputPointer.safeParse({ x: 2, y: 0 }).success).toBe(false);
    expect(InputPointer.safeParse({ x: 0, y: 0, extra: 1 }).success).toBe(false);
  });
  it("normalizes room codes and rejects I and O", () => {
    expect(RoomCode.parse(" abcd ")).toBe("ABCD");
    expect(RoomCode.safeParse("ABIO").success).toBe(false);
  });
});
