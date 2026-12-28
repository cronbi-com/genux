import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXCartGroup from './GenUXCartGroup';
import GenUXPrice from './GenUXPrice';
import GenUXProvider from './GenUXProvider';
import { GenUXCartLine } from './GenUXCartGroup';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [lines, setLines] = useState([
    {
      id: 'a',
      image: { src: '/selection/coast.svg', alt: '' },
      unitPrice: 189.9,
      previousUnitPrice: 169.9,
      currency: 'TRY',
      quantity: 2,
    },
    {
      id: 'b',
      image: { src: '/selection/forest.svg', alt: '' },
      unitPrice: 12.5,
      currency: 'TRY',
      quantity: 40,
      step: 10,
      min: 10,
      stockLeft: 60,
      max: 60,
    },
    { id: 'c', unitPrice: 320, currency: 'TRY', quantity: 1, unavailable: true },
  ]);
  const [selected, setSelected] = useState(['a']);
  const names: Record<string, string> = {
    a: t('Steel water bottle, 750 ml'),
    b: t('Shopping bags'),
    c: t('Desk lamp'),
  };
  const variants: Record<string, string> = { a: t('Blue'), b: t('Large') };
  const subtotal = lines
    .filter(line => selected.includes(line.id))
    .reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  return (
    <GenUXCartGroup
      seller={{ id: 'north', name: t('Example store'), href: '#cart-group' }}
      lines={lines.map(line => ({
        ...line,
        title: names[line.id]!,
        variant: variants[line.id],
        total: line.unitPrice * line.quantity,
      }))}
      selected={selected}
      onSelectionChange={setSelected}
      onQuantityChange={(id, quantity) =>
        setLines(lines.map(line => (line.id === id ? { ...line, quantity } : line)))
      }
      onRemove={id => {
        setLines(lines.filter(line => line.id !== id));
        setSelected(selected.filter(item => item !== id));
      }}
      subtotal={<GenUXPrice amount={subtotal} currency="TRY" />}
      notice={<p>{t('Free shipping above 500 TRY from this store.')}</p>}
    />
  );
}

function LineExample() {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(1);
  const [on, setOn] = useState(true);
  return (
    <GenUXCartLine
      line={{
        id: 'a',
        title: t('Desk lamp'),
        unitPrice: 320,
        currency: 'TRY',
        quantity,
        total: 320 * quantity,
      }}
      selected={on}
      onSelectedChange={setOn}
      onQuantityChange={setQuantity}
      onRemove={() => setQuantity(1)}
    />
  );
}

export default function CartGroupDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="cart-group-basic" title={t('Choice, changes and removal')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="cart-group-line" title={t('One line alone')}>
        <LineExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
