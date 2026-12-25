import { Rate } from 'antd';
import type { RateProps } from 'antd';
import { useId, useState, type AriaAttributes, type ComponentType } from 'react';
import { useI18n } from './useI18n';

// Native Rate forwards aria and plain HTML attributes to its list element through pickAttrs, but
// its published type does not declare them. The cast only widens the type to what it already sends.
const AccessibleRate = Rate as unknown as ComponentType<
  RateProps & AriaAttributes & { role?: string }
>;

export type GenUXRateProps = {
  /** Visible label of the rating; it also names the radio group. */
  label: string;
  /** Controlled score. 0 means no score yet. */
  value: number;
  onChange: (value: number) => void;
  /** How many steps the scale offers. */
  count?: number;
  /** Allow a half step, so 3.5 is a real value. */
  allowHalf?: boolean;
  /** Choosing the current score again clears it. */
  allowClear?: boolean;
  /** One meaning per whole step, from the lowest to the highest. */
  descriptions?: readonly string[];
  /** A read-only score is announced but cannot be changed. */
  readOnly?: boolean;
  disabled?: boolean;
};

/**
 * Native Ant Design Rate with a visible label and a readable score. The stars are never the only
 * carrier of the value: the current score and its meaning stay in text, so the rating survives
 * colour loss, a missing icon font and a screen reader.
 */
export default function GenUXRate({
  label,
  value,
  onChange,
  count = 5,
  allowHalf = false,
  allowClear = true,
  descriptions,
  readOnly = false,
  disabled = false,
}: GenUXRateProps) {
  const { t } = useI18n();
  const id = useId();
  const [hovered, setHovered] = useState<number>();
  const steps = Number.isInteger(count) && count > 0 ? count : 5;
  const score = Number.isFinite(value) ? Math.min(steps, Math.max(0, value)) : 0;
  const shown = hovered ?? score;
  // A description belongs to a whole step; a half step keeps the lower meaning.
  const meaning = shown > 0 ? descriptions?.[Math.ceil(shown) - 1] : undefined;

  return (
    <div className="genux-rate">
      <span id={`${id}-label`}>{label}</span>
      <AccessibleRate
        value={score}
        onChange={readOnly || disabled ? undefined : onChange}
        onHoverChange={next => setHovered(Number.isFinite(next) ? next : undefined)}
        count={steps}
        allowHalf={allowHalf}
        allowClear={allowClear && !readOnly}
        disabled={disabled || readOnly}
        tooltips={descriptions ? [...descriptions] : undefined}
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-score`}
      />
      <span id={`${id}-score`} role="status" aria-live="polite" aria-atomic="true">
        {score > 0
          ? t('{score} of {count}{meaning}', {
              score: score,
              count: steps,
              meaning: meaning ? ` · ${meaning}` : '',
            })
          : readOnly || disabled
            ? t('No score recorded')
            : t('Not rated yet. Choose a star, or use the arrow keys.')}
      </span>
    </div>
  );
}
