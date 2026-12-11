export function formatThousands(n: number): string {
  return n.toLocaleString("en-US");
}

export function roundTo(n: number, places: number): number {
  if (!Number.isInteger(places) || places < 0) {
    throw new Error("Bad places");
  }
  // Shift the decimal point via exponent notation so binary float error
  // (1.005 * 100 = 100.49999...) can't flip the rounding.
  return Number(`${Math.round(Number(`${n}e${places}`))}e-${places}`);
}
