import { describe, expect, test } from "bun:test";
import { add, clamp, divide, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
});

describe("clamp", () => {
  test("returns max when x is above the range", () => expect(clamp(15, 0, 10)).toBe(10));
  test("returns min when x is below the range", () => expect(clamp(-3, 0, 10)).toBe(0));
  test("returns x when x is within the range, including at the bounds", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });
  test("always returns a value within [min, max] when min <= max", () => {
    const cases: [number, number, number][] = [
      [-100, -5, 5],
      [100, -5, 5],
      [0, -5, 5],
      [7, 7, 7],
      [3, 7, 7],
      [11, 7, 7],
      [Number.POSITIVE_INFINITY, 0, 1],
      [Number.NEGATIVE_INFINITY, 0, 1],
    ];
    for (const [x, min, max] of cases) {
      const v = clamp(x, min, max);
      expect(v).toBeGreaterThanOrEqual(min);
      expect(v).toBeLessThanOrEqual(max);
    }
  });
  test("returns x unchanged when min is greater than max", () => {
    expect(clamp(5, 10, 0)).toBe(5);
    expect(clamp(-20, 10, 0)).toBe(-20);
    expect(clamp(20, 10, 0)).toBe(20);
  });
});
