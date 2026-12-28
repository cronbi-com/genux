import { useEffect, useRef, type ReactNode } from 'react';
import { GenUXCard } from './cards/GenUXCard';
import { GenUXCheckbox } from './GenUXControls';
import GenUXIconButton from './GenUXIconButton';
import GenUXInputNumber from './GenUXInputNumber';
import GenUXPill from './GenUXPill';
import GenUXPrice from './GenUXPrice';
import Thumbnail from './Thumbnail';
import { formatMoney } from '../data/commerce-format';
import { useI18n } from './useI18n';

export type GenUXCartLineData = Readonly<{
  id: string;
  title: string;
  href?: string;
  variant?: string;
  image?: Readonly<{ src: string; alt: string }>;
  unitPrice: number;
  /** The unit price when the line was added; a different one is pointed out. */
  previousUnitPrice?: number;
  currency: string;
  quantity: number;
  /** Ready line total. The component does not multiply. */
  total: number;
  min?: number;
  max?: number;
  step?: number;
  /** Pieces left, when there are few of them. */
  stockLeft?: number;
  /** No longer on sale: it cannot be chosen or changed, only removed. */
  unavailable?: boolean;
}>;
export type GenUXCartLineProps = {
  line: GenUXCartLineData;
  selected: boolean;
  onSelectedChange: (selected: boolean) => void;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

/** One product of the cart with its choice, quantity and total. */
export function GenUXCartLine({
  line,
  selected,
  onSelectedChange,
  onQuantityChange,
  onRemove,
}: GenUXCartLineProps) {
  const { t, locale } = useI18n();
  const changed = line.previousUnitPrice !== undefined && line.previousUnitPrice !== line.unitPrice;
  return (
    <div className="genux-cart-line" data-unavailable={line.unavailable || undefined}>
      <GenUXCheckbox
        checked={selected && !line.unavailable}
        disabled={line.unavailable}
        aria-label={t('Select {name}', { name: line.title })}
        onChange={event => onSelectedChange(event.target.checked)}
      />
      <Thumbnail src={line.image?.src} alt={line.image?.alt} />
      <div className="genux-cart-line-text">
        {line.href ? <a href={line.href}>{line.title}</a> : <strong>{line.title}</strong>}
        {line.variant && <span className="genux-cart-muted">{line.variant}</span>}
        <GenUXPrice
          size="small"
          amount={line.unitPrice}
          currency={line.currency}
          unit={t('piece')}
        />
        {line.unavailable ? (
          <GenUXPill color="error">{t('No longer on sale')}</GenUXPill>
        ) : (
          <>
            {changed && (
              <GenUXPill color="warning">
                {t('Price changed, it was {price}', {
                  price: formatMoney(line.previousUnitPrice, line.currency, locale) ?? '',
                })}
              </GenUXPill>
            )}
            {line.stockLeft !== undefined && (
              <GenUXPill color="warning">
                {t('Only {count} left', { count: line.stockLeft })}
              </GenUXPill>
            )}
          </>
        )}
      </div>
      <div className="genux-cart-line-order">
        <GenUXInputNumber<number>
          value={line.quantity}
          min={line.min ?? 1}
          max={line.max}
          step={line.step ?? 1}
          precision={0}
          disabled={line.unavailable}
          aria-label={t('Quantity of {name}', { name: line.title })}
          onChange={next => {
            if (next !== null) onQuantityChange(next);
          }}
        />
        <div className="genux-cart-line-end">
          {!line.unavailable && <GenUXPrice amount={line.total} currency={line.currency} />}
          <GenUXIconButton
            icon="trash"
            fill="text"
            aria-label={t('Remove {name} from the cart', { name: line.title })}
            onClick={() => onRemove()}
          />
        </div>
      </div>
    </div>
  );
}

export type GenUXCartGroupProps = {
  seller: Readonly<{ id: string; name: string; href?: string }>;
  lines: readonly GenUXCartLineData[];
  /** Ids of the chosen lines; ids of other groups may be among them. */
  selected: readonly string[];
  onSelectionChange: (selected: string[]) => void;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  /** Ready subtotal of the group. */
  subtotal?: ReactNode;
  /** A message about the group, such as a minimum order. */
  notice?: ReactNode;
};

/** The lines one seller ships, chosen together or one by one. */
export default function GenUXCartGroup({
  seller,
  lines,
  selected,
  onSelectionChange,
  onQuantityChange,
  onRemove,
  subtotal,
  notice,
}: GenUXCartGroupProps) {
  const { t } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const removed = useRef<{ id: string; index: number } | null>(null);
  const available = lines.filter(line => !line.unavailable).map(line => line.id);
  const chosen = available.filter(id => selected.includes(id));
  useEffect(() => {
    const last = removed.current;
    if (!last || lines.some(line => line.id === last.id)) return;
    removed.current = null;
    const buttons = root.current?.querySelectorAll<HTMLElement>('.genux-cart-line-end button');
    (buttons?.[last.index] ?? buttons?.[buttons.length - 1])?.focus();
  }, [lines]);
  const others = () => selected.filter(id => !available.includes(id));
  return (
    <GenUXCard
      className="genux-cart-group"
      title={seller.name}
      titleHref={seller.href}
      header={
        <GenUXCheckbox
          checked={available.length > 0 && chosen.length === available.length}
          indeterminate={chosen.length > 0 && chosen.length < available.length}
          disabled={available.length === 0}
          onChange={event =>
            onSelectionChange(event.target.checked ? [...others(), ...available] : others())
          }
        >
          {t('Select all from {name}', { name: seller.name })}
        </GenUXCheckbox>
      }
      body={
        <div ref={root}>
          {notice}
          <ul className="genux-cart-lines" role="list">
            {lines.map((line, index) => (
              <li key={line.id}>
                <GenUXCartLine
                  line={line}
                  selected={selected.includes(line.id)}
                  onSelectedChange={on =>
                    onSelectionChange(
                      on ? [...selected, line.id] : selected.filter(id => id !== line.id),
                    )
                  }
                  onQuantityChange={quantity => onQuantityChange(line.id, quantity)}
                  onRemove={() => {
                    removed.current = { id: line.id, index };
                    onRemove(line.id);
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      }
      footer={
        subtotal && (
          <div className="genux-cart-subtotal">
            <span>{t('Subtotal')}</span>
            {subtotal}
          </div>
        )
      }
    />
  );
}
