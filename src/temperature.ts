/** Converts degrees Celsius to degrees Fahrenheit. */
export function cToF(c: number): number {
  return (c * 9) / 5 + 32;
}

/** Converts degrees Fahrenheit to degrees Celsius. */
export function fToC(f: number): number {
  return ((f - 32) * 5) / 9;
}

/** Converts degrees Celsius to Kelvin. Throws below absolute zero (-273.15). */
export function cToK(c: number): number {
  if (c < -273.15) throw new Error("Below absolute zero");
  return c + 273.15;
}
