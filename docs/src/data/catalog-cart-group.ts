import type { ComponentDoc } from './catalog';
export const cartGroupComponent: ComponentDoc = {
  slug: 'cart-group',
  title: 'Cart group',
  summary: 'Split a cart by the seller that ships each part.',
  antdComponent: 'Composition: Card, Checkbox and InputNumber',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/checkbox/',
  whenToUse: [
    'Use one group for every seller in the cart.',
    'Pass ready line totals and subtotals.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Choice, changes and removal',
      description:
        'The seller box chooses every line that is still on sale. Each change is told in words.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCartGroup from '../src/react/GenUXCartGroup';
import GenUXPrice from '../src/react/GenUXPrice';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-card.css';
import '../src/styles/genux-commerce-card.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-cart-group.css';

export default function Example() {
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
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'line',
      title: 'One line alone',
      description: 'The line is exported too, for a small cart or an order summary.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXCartLine } from '../src/react/GenUXCartGroup';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-card.css';
import '../src/styles/genux-commerce-card.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-cart-group.css';

export default function Example() {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(1);
  const [on, setOn] = useState(true);
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'seller',
      type: '{ id; name; href? }',
      defaultValue: 'Required',
      description: 'The seller; the name becomes a link with an address.',
    },
    {
      property: 'lines',
      type: 'GenUXCartLineData[]',
      defaultValue: 'Required',
      description: 'Lines with title, prices, quantity, ready total and limits.',
    },
    {
      property: 'selected',
      type: 'string[]',
      defaultValue: 'Required',
      description: 'Ids of the chosen lines.',
    },
    {
      property: 'onSelectionChange',
      type: '(selected: string[]) => void',
      defaultValue: 'Required',
      description: 'Reports the chosen ids. Ids of other groups are kept.',
    },
    {
      property: 'onQuantityChange',
      type: '(id: string, quantity: number) => void',
      defaultValue: 'Required',
      description: 'Reports a new quantity.',
    },
    {
      property: 'onRemove',
      type: '(id: string) => void',
      defaultValue: 'Required',
      description: 'Asks the host to remove a line.',
    },
    {
      property: 'subtotal',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Ready subtotal of the group.',
    },
    {
      property: 'notice',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'A message about the group, such as a minimum order.',
    },
  ],
  accessibility: [
    'Every control reads the product name. After a removal the focus moves to the next line.',
  ],
  notes: ['Pass previousUnitPrice, stockLeft or unavailable on a line to point out a change.'],
};
