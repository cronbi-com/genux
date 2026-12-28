/** One chosen attribute and its chosen values, both by id. */
export type VariantAxis = Readonly<{ attributeId: string; optionIds: readonly string[] }>;
/** Option id by attribute id. */
export type VariantCombination = Readonly<Record<string, string>>;

/** How many variants the axes make, without building them. */
export function countCombinations(axes: readonly VariantAxis[]): number {
  return axes.length ? axes.reduce((total, axis) => total * axis.optionIds.length, 1) : 0;
}

/** The first `limit` variants; the last axis changes fastest. */
export function buildCombinations(
  axes: readonly VariantAxis[],
  limit = Number.POSITIVE_INFINITY,
): VariantCombination[] {
  const total = Math.min(countCombinations(axes), limit);
  return Array.from({ length: total }, (_, index) => {
    let rest = index;
    const picked: [string, string][] = [];
    for (const { attributeId, optionIds } of [...axes].reverse()) {
      picked.unshift([attributeId, optionIds[rest % optionIds.length]!]);
      rest = Math.floor(rest / optionIds.length);
    }
    return Object.fromEntries(picked);
  });
}

/** How many variants of `before` no longer exist in `after`. */
export function countRemoved(
  before: readonly VariantAxis[],
  after: readonly VariantAxis[],
): number {
  const total = countCombinations(before);
  const sameAxes =
    before.length === after.length &&
    before.every(axis => after.some(next => next.attributeId === axis.attributeId));
  if (!sameAxes) return total;
  const kept = before.map(axis => ({
    attributeId: axis.attributeId,
    optionIds: axis.optionIds.filter(id =>
      after.find(next => next.attributeId === axis.attributeId)!.optionIds.includes(id),
    ),
  }));
  return total - countCombinations(kept);
}
