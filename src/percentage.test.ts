import { describe, expect, test } from "bun:test";
import { percentage } from "./calculator.ts";

describe("percentage", () => {
  test("returns part as a percentage of whole", () => expect(percentage(1, 4)).toBe(25));
  test("refuses a whole of zero", () =>
    expect(() => percentage(1, 0)).toThrow(new Error("Division by zero")));
});
