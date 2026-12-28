import type { ComponentDoc } from './catalog';
export const orderPanelComponent: ComponentDoc = {
  slug: 'order-panel',
  title: 'Order panel',
  summary: 'Price, options, quantity and shipping in one buying box.',
  antdComponent: 'Composition: Card, InputNumber and Button',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/input-number/',
  whenToUse: [
    'Place it beside the pictures of a product.',
    'Pass ready prices; the box adds nothing up.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Smallest, largest and pending',
      description:
        'An unusable quantity locks the button and says why. A double press orders once.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXOrderPanel from '../src/react/GenUXOrderPanel';
import GenUXPrice from '../src/react/GenUXPrice';
import GenUXButton from '../src/react/GenUXButton';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-card.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-order-panel.css';

export default function Example() {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(5);
  const [orders, setOrders] = useState(0);
  const add = () =>
    new Promise<void>(done =>
      setTimeout(() => {
        setOrders(count => count + 1);
        done();
      }, 900),
    );
  return (
    <GenUXProvider appearance="docs">
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <GenUXOrderPanel
          price={<GenUXPrice size="large" amount={38.5} currency="TRY" unit={t('piece')} />}
          quantity={quantity}
          min={10}
          max={500}
          step={5}
          onQuantityChange={setQuantity}
          shipping={<p>{t('Ships within two working days')}</p>}
          onAddToCart={add}
          secondaryAction={<GenUXButton width="full" fill="outline" text={t('Ask the seller')} />}
        />
        <p role="status">{orders > 0 && t('Added to the cart: {count}', { count: orders })}</p>
      </GenUXFlex>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'soldout',
      title: 'Not available',
      description: 'A limit below the smallest order means the product cannot be ordered.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXOrderPanel from '../src/react/GenUXOrderPanel';
import GenUXPrice from '../src/react/GenUXPrice';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-card.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-order-panel.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXOrderPanel
        price={<GenUXPrice size="large" amount={38.5} currency="TRY" />}
        quantity={10}
        min={10}
        max={0}
        onQuantityChange={() => {}}
        onAddToCart={() => {}}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'title',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Heading of the box.',
    },
    {
      property: 'price',
      type: 'ReactNode',
      defaultValue: 'Required',
      description: 'A ready price.',
    },
    {
      property: 'options',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Variant choices.',
    },
    {
      property: 'quantity',
      type: 'number',
      defaultValue: 'Required',
      description: 'The quantity in the box.',
    },
    { property: 'min', type: 'number', defaultValue: '1', description: 'Smallest order.' },
    { property: 'max', type: 'number', defaultValue: 'undefined', description: 'Largest order.' },
    {
      property: 'step',
      type: 'number',
      defaultValue: '1',
      description: 'The quantity must be a multiple of this.',
    },
    {
      property: 'shipping',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Delivery information.',
    },
    {
      property: 'pending',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Locks the box while the host adds the product.',
    },
    {
      property: 'onQuantityChange',
      type: '(quantity: number) => void',
      defaultValue: 'Required',
      description: 'Reports the typed quantity, unusable ones included.',
    },
    {
      property: 'onAddToCart',
      type: '() => void | Promise',
      defaultValue: 'Required',
      description: 'Adds once. A returned promise keeps the button locked until it settles.',
    },
    {
      property: 'secondaryAction',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'A second action under the button.',
    },
  ],
  accessibility: [
    'The reason of a locked button is announced and tied to the field and the button.',
  ],
  notes: ['On a wide screen the box stays in view while the page scrolls.'],
};
