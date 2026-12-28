import { findPriceTier } from '../data/price-tiers';
import GenUXPrice from './GenUXPrice';
import GenUXRadioCards from './GenUXRadioCards';
import { useI18n } from './useI18n';

export type GenUXPriceTier = Readonly<{
  id: string;
  minQty: number;
  /** Leave it out, or null, for a tier without an upper limit. */
  maxQty?: number | null;
  price: number;
  originalPrice?: number;
  note?: string;
}>;
export type GenUXPriceTiersProps = {
  tiers: readonly GenUXPriceTier[];
  currency: string;
  /** The quantity in the order; its tier is marked. */
  quantity?: number;
  /** Turns the tiers into choices. */
  onSelect?: (id: string) => void;
};

/** Unit prices that fall as the quantity grows. */
export default function GenUXPriceTiers({
  tiers,
  currency,
  quantity,
  onSelect,
}: GenUXPriceTiersProps) {
  const { t, locale } = useI18n();
  const format = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US');
  const active = findPriceTier(tiers, quantity)?.id ?? null;
  const range = ({ minQty, maxQty }: GenUXPriceTier) =>
    maxQty == null
      ? t('{min}+ pieces', { min: format.format(minQty) })
      : minQty === maxQty
        ? t('Exactly {min}', { min: format.format(minQty) })
        : t('{min}–{max} pieces', { min: format.format(minQty), max: format.format(maxQty) });
  const price = (tier: GenUXPriceTier) => (
    <GenUXPrice
      amount={tier.price}
      originalAmount={tier.originalPrice}
      currency={currency}
      note={tier.note}
    />
  );
  if (onSelect)
    return (
      <div className="genux-price-tiers">
        <GenUXRadioCards
          label={t('Price by quantity')}
          layout="boxes"
          value={active}
          onChange={onSelect}
          options={tiers.map(tier => ({
            id: tier.id,
            label: (
              <span className="genux-price-tier">
                <span>{range(tier)}</span>
                {price(tier)}
              </span>
            ),
          }))}
        />
      </div>
    );
  return (
    <ul className="genux-price-tiers" role="list" aria-label={t('Price by quantity')}>
      {tiers.map(tier => (
        <li
          key={tier.id}
          className="genux-price-tier"
          data-active={tier.id === active || undefined}
        >
          <span>{range(tier)}</span>
          {price(tier)}
          {tier.id === active && <strong>{t('Your quantity')}</strong>}
        </li>
      ))}
    </ul>
  );
}
