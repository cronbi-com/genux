import GenUXTypography from './GenUXTypography';
import VisuallyHidden from './VisuallyHidden';
import { formatMoney } from '../data/commerce-format';
import { useI18n } from './useI18n';

export type GenUXPriceProps = {
  /** The amount to show. Anything that is not a finite number reads as missing, never as zero. */
  amount?: number | null;
  /** ISO 4217 code. The component formats and never converts. */
  currency: string;
  /** Shown struck through only while it is higher than `amount`. */
  originalAmount?: number;
  /** What one price covers, such as "piece". */
  unit?: string;
  size?: 'small' | 'medium' | 'large';
  /** A short line under the price, such as the tax statement. */
  note?: string;
};

/** One price in the reader's number format, with its old price, unit and note. */
export default function GenUXPrice({
  amount,
  currency,
  originalAmount,
  unit,
  size = 'medium',
  note,
}: GenUXPriceProps) {
  const { t, locale } = useI18n();
  const price = formatMoney(amount, currency, locale);
  const reduced =
    price !== null && typeof originalAmount === 'number' && originalAmount > (amount as number);
  const previous = reduced ? formatMoney(originalAmount, currency, locale) : null;
  return (
    <span className="genux-price" data-size={size} data-reduced={previous ? 'true' : undefined}>
      <span className="genux-price-line">
        <GenUXTypography.Text className="genux-price-amount">
          {price ?? (
            <>
              <span aria-hidden="true">—</span>
              <VisuallyHidden>{t('No price available')}</VisuallyHidden>
            </>
          )}
        </GenUXTypography.Text>
        {price && unit && <span className="genux-price-muted">/ {unit}</span>}
        {previous && (
          <span className="genux-price-muted">
            <VisuallyHidden>{t('Old price')} </VisuallyHidden>
            <del>{previous}</del>
          </span>
        )}
      </span>
      {note && <span className="genux-price-muted">{note}</span>}
    </span>
  );
}
