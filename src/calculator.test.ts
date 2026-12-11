import { describe, expect, test } from "bun:test";
import { add, clamp, divide, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));

  describe("clamp", () => {
    test("returns a value within range unchanged", () => expect(clamp(5, 0, 10)).toBe(5));
    test("raises a value below min to min", () => expect(clamp(-1, 0, 10)).toBe(0));
    test("lowers a value above max to max", () => expect(clamp(11, 0, 10)).toBe(10));
  });
});
