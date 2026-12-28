export type PriceTierRange = Readonly<{ id: string; minQty: number; maxQty?: number | null }>;

/** The tier whose range holds the quantity, both limits included; null outside every range. */
export function findPriceTier<T extends PriceTierRange>(
  tiers: readonly T[],
  quantity: number | undefined,
): T | null {
  if (quantity === undefined || !Number.isFinite(quantity)) return null;
  return (
    tiers.find(
      tier => quantity >= tier.minQty && (tier.maxQty == null || quantity <= tier.maxQty),
    ) ?? null
  );
}
