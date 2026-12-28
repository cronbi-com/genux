import type { ComponentDoc } from './catalog';
export const priceComponent: ComponentDoc = {
  slug: 'price',
  title: 'Price',
  summary: 'Show one price with its currency, old price, unit and tax note.',
  antdComponent: 'Composition: Typography',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/typography/',
  whenToUse: [
    'Show a product, tier or line price that people compare.',
    'Pass the amount in the currency it is sold in; the component formats and never converts.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Price and unit',
      description: 'The amount follows the page language, with its unit and tax note.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXPrice from '../src/react/GenUXPrice';
import '../src/styles/genux-price.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXPrice amount={1249.9} currency="TRY" unit={t('piece')} note={t('Tax included')} />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'reduced',
      title: 'Reduced price',
      description: 'The old price is struck through and announced as the old price.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXPrice from '../src/react/GenUXPrice';
import '../src/styles/genux-price.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXPrice size="large" amount={89.5} originalAmount={120} currency="USD" />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'missing',
      title: 'Missing price',
      description: 'A missing amount shows a dash and never reads as zero.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXPrice from '../src/react/GenUXPrice';
import '../src/styles/genux-price.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXPrice amount={null} currency="EUR" unit={t('piece')} />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'amount',
      type: 'number | null',
      defaultValue: 'undefined',
      description: 'The price. Anything that is not a finite number reads as missing.',
    },
    {
      property: 'currency',
      type: 'string',
      defaultValue: 'Required',
      description: 'ISO 4217 code used for the format.',
    },
    {
      property: 'originalAmount',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Old price, shown only while it is higher than the amount.',
    },
    {
      property: 'unit',
      type: 'string',
      defaultValue: 'undefined',
      description: 'What one price covers, such as a piece.',
    },
    {
      property: 'size',
      type: "'small' | 'medium' | 'large'",
      defaultValue: 'medium',
      description: 'Text size of the amount.',
    },
    {
      property: 'note',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Short line under the price, such as the tax statement.',
    },
  ],
  accessibility: [
    'The old price has a spoken label, so it is never confused with the current one.',
  ],
  notes: ['Exchange rates, discounts and tax are calculated by the host.'],
};
