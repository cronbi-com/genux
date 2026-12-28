import type { ComponentDoc } from './catalog';
export const priceTiersComponent: ComponentDoc = {
  slug: 'price-tiers',
  title: 'Price tiers',
  summary: 'Show how the unit price falls as the quantity grows.',
  antdComponent: 'Composition: Radio and Typography',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/radio/',
  whenToUse: [
    'Show quantity discounts on a wholesale product.',
    'Calculate the price in the host; the component marks the matching tier.',
  ],
  examples: [
    {
      id: 'choice',
      title: 'Choose a tier',
      description: 'A chosen tier sets its smallest quantity.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXPriceTiers from '../src/react/GenUXPriceTiers';
import GenUXInputNumber from '../src/react/GenUXInputNumber';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-price-tiers.css';

export default function Example() {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(60);
  const tiers = [
    { id: 'a', minQty: 10, maxQty: 49, price: 42 },
    { id: 'b', minQty: 50, maxQty: 199, price: 38.5, originalPrice: 42 },
    { id: 'c', minQty: 200, price: 34.9, originalPrice: 42 },
  ];
  return (
    <GenUXProvider appearance="docs">
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <GenUXPriceTiers
          currency="TRY"
          tiers={tiers}
          quantity={quantity}
          onSelect={id => setQuantity(tiers.find(tier => tier.id === id)?.minQty ?? quantity)}
        />
        <label>
          {t('Quantity')}{' '}
          <GenUXInputNumber<number>
            value={quantity}
            min={0}
            onChange={next => setQuantity(next ?? 0)}
          />
        </label>
      </GenUXFlex>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'plain',
      title: 'Plain information',
      description: 'Without a handler the tiers are a list, not choices.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXPriceTiers from '../src/react/GenUXPriceTiers';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-price-tiers.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXPriceTiers
        currency="USD"
        quantity={200}
        tiers={[
          { id: 'a', minQty: 1, maxQty: 199, price: 2.4, note: t('Tax included') },
          { id: 'b', minQty: 200, price: 1.95, note: t('Tax included') },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'tiers',
      type: '{ id; minQty; maxQty?; price; originalPrice?; note? }[]',
      defaultValue: 'Required',
      description: 'The tiers. Both limits belong to the tier; the last one has no upper limit.',
    },
    {
      property: 'currency',
      type: 'string',
      defaultValue: 'Required',
      description: 'ISO 4217 code used for the format.',
    },
    {
      property: 'quantity',
      type: 'number',
      defaultValue: 'undefined',
      description: 'The quantity in the order. Outside every range no tier is marked.',
    },
    {
      property: 'onSelect',
      type: '(id: string) => void',
      defaultValue: 'undefined',
      description: 'Turns the tiers into choices.',
    },
  ],
  accessibility: [
    'As choices the tiers are one radio group; as information the active tier says so in words.',
  ],
  notes: ['Tax notes come ready from the host.'],
};
