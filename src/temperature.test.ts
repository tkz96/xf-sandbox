import { describe, expect, test } from "bun:test";
import { cToF, cToK, fToC } from "./temperature.ts";

describe("temperature", () => {
  test("converts Celsius to Fahrenheit", () => expect(cToF(100)).toBe(212));
  test("converts Fahrenheit to Celsius", () => expect(fToC(32)).toBe(0));
  test("converts Celsius to Kelvin", () => expect(cToK(0)).toBe(273.15));
  test("refuses Celsius below absolute zero", () =>
    expect(() => cToK(-273.16)).toThrow("Below absolute zero"));
  test("allows exactly absolute zero", () => expect(cToK(-273.15)).toBe(0));
});
