/** 0 → sapling, 1 → fully grown. Log-scaled so early commits matter most. */
export function growthOf(total: number) {
  return Math.min(1, Math.log10(Math.max(0, total) + 1) / 4);
}
