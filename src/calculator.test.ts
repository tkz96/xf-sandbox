import { describe, expect, test } from "bun:test";
import { add, divide, modulo, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("modulo returns the remainder", () => expect(modulo(7, 3)).toBe(1));
  test("refuses modulo by zero", () => expect(() => modulo(1, 0)).toThrow("Division by zero"));
});
