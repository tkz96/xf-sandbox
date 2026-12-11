import { describe, expect, test } from "bun:test";
import { formatThousands, roundTo } from "./format.ts";

describe("formatThousands", () => {
  test("groups digits with commas", () => expect(formatThousands(1234567)).toBe("1,234,567"));
  test("keeps the sign of negatives", () => expect(formatThousands(-1000)).toBe("-1,000"));
});

describe("roundTo", () => {
  test("rounds 1.005 up to 1.01 despite binary floating point", () =>
    expect(roundTo(1.005, 2)).toBe(1.01));
  test("rounds halves up with zero places", () => expect(roundTo(2.5, 0)).toBe(3));
  test("rejects negative places", () => expect(() => roundTo(1, -1)).toThrow("Bad places"));
  test("rejects non-integer places", () => expect(() => roundTo(1, 1.5)).toThrow("Bad places"));
  test("throws an Error instance", () => expect(() => roundTo(1, -1)).toThrow(Error));
});
