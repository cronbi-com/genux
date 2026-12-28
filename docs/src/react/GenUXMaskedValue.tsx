import GenUXButton from './GenUXButton';
import GenUXTooltip from './GenUXTooltip';
import GenUXTypography from './GenUXTypography';
import { formatMoney } from '../data/commerce-format';
import { useI18n } from './useI18n';

export type GenUXMaskedValueProps = {
  /** Leave it out while the reader may not see it. The component only knows what it is given. */
  value?: number | string | null;
  /** Why the value is closed. Opens on hover and on keyboard focus. */
  hint: string;
  currency?: string;
  /** Paints a gain as success and a loss as error, always with its sign. */
  positive?: boolean;
  /** Shows the reveal button. The host checks the permission and then supplies `value`. */
  onReveal?: () => void;
};

/** A closed value says why it is closed; an open one reads like any other value. */
export default function GenUXMaskedValue({
  value,
  hint,
  currency,
  positive = false,
  onReveal,
}: GenUXMaskedValueProps) {
  const { t, locale } = useI18n();
  if (value === undefined || value === null || value === '')
    return (
      <span className="genux-masked-value">
        <GenUXTooltip title={hint}>
          <span
            className="genux-masked-value-closed"
            tabIndex={0}
            role="note"
            aria-label={`${t('Hidden value')}. ${hint}`}
          >
            —
          </span>
        </GenUXTooltip>
        {onReveal && (
          <GenUXButton size="sm" fill="outline" text={t('Reveal')} onClick={() => onReveal()} />
        )}
      </span>
    );
  const text =
    typeof value === 'number'
      ? formatMoney(value, currency, locale, positive ? { signDisplay: 'exceptZero' } : {})
      : value;
  const trend =
    positive && typeof value === 'number' && value !== 0
      ? value > 0
        ? 'gain'
        : 'loss'
      : undefined;
  return (
    <span className="genux-masked-value" data-trend={trend}>
      <GenUXTypography.Text>{text ?? t('No value available')}</GenUXTypography.Text>
    </span>
  );
}
