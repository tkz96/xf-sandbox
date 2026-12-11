/** Returns the median of xs. Throws on empty input. */
export function median(xs: number[]): number {
  if (xs.length === 0) throw new Error("Empty input");
  const sorted = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid] as number;
  return ((sorted[mid - 1] as number) + (sorted[mid] as number)) / 2;
}

/** Returns the most frequent value in xs; ties go to the smallest. Throws on empty input. */
export function mode(xs: number[]): number {
  if (xs.length === 0) throw new Error("Empty input");
  const counts = new Map<number, number>();
  for (const x of xs) counts.set(x, (counts.get(x) ?? 0) + 1);
  let best = xs[0] as number;
  for (const [value, count] of counts) {
    const bestCount = counts.get(best) as number;
    if (count > bestCount || (count === bestCount && value < best)) best = value;
  }
  return best;
}

/** Returns the population standard deviation of xs. Throws on empty input. */
export function stddev(xs: number[]): number {
  if (xs.length === 0) throw new Error("Empty input");
  const mean = xs.reduce((sum, x) => sum + x, 0) / xs.length;
  const variance = xs.reduce((sum, x) => sum + (x - mean) ** 2, 0) / xs.length;
  return Math.sqrt(variance);
}
