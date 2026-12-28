import { useId, useRef, useState, type ReactNode } from 'react';
import { GenUXCard } from './cards/GenUXCard';
import GenUXButton from './GenUXButton';
import GenUXInputNumber from './GenUXInputNumber';
import { useI18n } from './useI18n';

export type GenUXOrderPanelProps = {
  /** Heading of the box. */
  title?: string;
  price: ReactNode;
  /** Variant choices. */
  options?: ReactNode;
  quantity: number;
  min?: number;
  max?: number;
  /** The quantity must be a multiple of this. */
  step?: number;
  shipping?: ReactNode;
  /** The host is adding the order. */
  pending?: boolean;
  onQuantityChange: (quantity: number) => void;
  /** A returned promise keeps the button locked until it settles. */
  onAddToCart: () => void | Promise<unknown>;
  secondaryAction?: ReactNode;
};

/** Price, options, quantity, shipping and the add button in buying order. It adds nothing up. */
export default function GenUXOrderPanel({
  title,
  price,
  options,
  quantity,
  min = 1,
  max,
  step = 1,
  shipping,
  pending = false,
  onQuantityChange,
  onAddToCart,
  secondaryAction,
}: GenUXOrderPanelProps) {
  const { t, locale } = useI18n();
  const id = useId();
  const running = useRef(false);
  const [adding, setAdding] = useState(false);
  const format = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US');
  const problem =
    max !== undefined && max < min
      ? t('This product cannot be ordered right now.')
      : !(quantity >= min)
        ? t('Order at least {count}.', { count: format.format(min) })
        : max !== undefined && quantity > max
          ? t('Order at most {count}.', { count: format.format(max) })
          : step > 1 && quantity % step !== 0
            ? t('Order in multiples of {count}.', { count: format.format(step) })
            : '';
  const busy = pending || adding;
  const add = async () => {
    if (running.current || busy || problem) return;
    running.current = true;
    try {
      const result = onAddToCart();
      if (result) {
        setAdding(true);
        await result;
      }
    } finally {
      running.current = false;
      setAdding(false);
    }
  };
  return (
    <GenUXCard
      className="genux-order-panel"
      title={title ?? t('Your order')}
      body={
        <div className="genux-order-body">
          {price}
          {options}
          <div className="genux-order-quantity">
            <label htmlFor={`${id}-quantity`}>{t('Quantity')}</label>
            <GenUXInputNumber<number>
              id={`${id}-quantity`}
              value={quantity}
              min={0}
              step={step}
              precision={0}
              disabled={busy}
              status={problem ? 'error' : undefined}
              aria-describedby={`${id}-problem`}
              onChange={next => onQuantityChange(next ?? 0)}
            />
            <p id={`${id}-problem`} role="status">
              {problem}
            </p>
          </div>
          {shipping}
          <GenUXButton
            width="full"
            size="lg"
            text={t('Add to cart')}
            state={busy ? 'loading' : undefined}
            disabled={!!problem}
            aria-describedby={`${id}-problem`}
            onClick={() => void add()}
          />
          {secondaryAction}
        </div>
      }
    />
  );
}
