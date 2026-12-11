/** Adds two numbers. */
export function add(a: number, b: number): number {
  return a + b;
}

/** Subtracts b from a. */
export function subtract(a: number, b: number): number {
  return a - b;
}

/** Multiplies two numbers. */
export function multiply(a: number, b: number): number {
  return a * b;
}

/** Divides a by b. Throws on division by zero. */
export function divide(a: number, b: number): number {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

/** Limits x to the range [min, max]. If min is greater than max, returns x unchanged. */
export function clamp(x: number, min: number, max: number): number {
  if (min > max) return x;
  return Math.max(min, Math.min(x, max));
}
