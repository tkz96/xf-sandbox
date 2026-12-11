import { describe, expect, test } from "bun:test";
import { add, divide, multiply, power, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("raises a base to a positive exponent", () => expect(power(2, 10)).toBe(1024));
  test("raises a base to the zero exponent", () => expect(power(5, 0)).toBe(1));
  test("raises a base to a negative exponent", () => expect(power(2, -1)).toBe(0.5));
  test("refuses a fractional exponent", () =>
    expect(() => power(4, 0.5)).toThrow("Fractional exponent"));
});
