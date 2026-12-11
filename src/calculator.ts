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

/** Raises base to the given integer exponent. Throws on a fractional exponent. */
export function power(base: number, exponent: number): number {
  if (!Number.isInteger(exponent)) throw new Error("Fractional exponent");
  return base ** exponent;
}
