import { describe, expect, test } from "bun:test";
import { median, mode, stddev } from "./stats.ts";

describe("median", () => {
  test("returns the middle value of an odd-length list", () => expect(median([3, 1, 2])).toBe(2));
  test("averages the two middle values of an even-length list", () =>
    expect(median([4, 1, 3, 2])).toBe(2.5));
  test("throws on empty input", () => expect(() => median([])).toThrow("Empty input"));
});

describe("mode", () => {
  test("returns the most frequent value", () => expect(mode([1, 2, 2, 3])).toBe(2));
  test("returns the smallest value on a tie", () => expect(mode([3, 3, 1, 1, 2])).toBe(1));
  test("throws on empty input", () => expect(() => mode([])).toThrow("Empty input"));
});

describe("stddev", () => {
  test("returns the population standard deviation", () =>
    expect(stddev([2, 4, 4, 4, 5, 5, 7, 9])).toBe(2));
  test("throws on empty input", () => expect(() => stddev([])).toThrow("Empty input"));
});
