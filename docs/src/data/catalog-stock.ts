import type { ComponentDoc } from './catalog';
export const stockComponent: ComponentDoc = {
  slug: 'stock',
  title: 'Stock',
  summary: 'Read opening, high, low and closing prices for ordered periods.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg',
  whenToUse: [
    'Keep every period in the same currency and duration.',
    'The body connects opening and closing prices. The wick shows the full range.',
  ],
  examples: [
    {
      id: 'week',
      title: 'Daily price range',
      description: 'Inspect the four prices for a selected day.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXStock from '../src/react/GenUXStock';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXStock
        title="Daily price range"
        description="The price rose on Monday, fell on Tuesday and closed unchanged on Wednesday."
        unit="Price (₺)"
        periods={[{ label: 'Mon', open: 100, high: 110, low: 98, close: 108 }, { label: 'Tue', open: 108, high: 112, low: 101, close: 104 }, { label: 'Wed', open: 104, high: 107, low: 100, close: 104 }, { label: 'Thu', open: 104, high: 114, low: 103, close: 111 }]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'check',
      title: 'Price validation',
      description: 'Correct the high to restore the candle and table.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXStock from '../src/react/GenUXStock';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXStock
        title="Price validation"
        description="The recorded high is below the closing price."
        unit="Price (₺)"
        periods={[{ label: 'Mon', open: 100, high: 102, low: 97, close: 105 }]}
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
      description: 'Names the figure and its full data table.',
      defaultValue: 'Required',
    },
    {
      property: 'description',
      type: 'string',
      description: 'Explain the trend, unit and relevant gaps in plain language.',
      defaultValue: 'Required',
    },
    {
      property: 'periods',
      type: "GenUXStockProps['periods']",
      description: 'One entry per period with a label, open, high, low and close.',
      defaultValue: 'Required',
    },
    {
      property: 'unit',
      type: 'string',
      description: 'Shared vertical axis unit.',
      defaultValue: 'Required',
    },
    {
      property: 'emptyText',
      type: 'string',
      description: 'Explanation shown when there are no measurements.',
      defaultValue: 'Localized message',
    },
  ],
  accessibility: [
    'Use Tab and the arrow keys to select a record and read its values below the chart.',
    'The table presents the data with row and column headings.',
  ],
  notes: [
    'Hollow candles indicate a higher close, solid candles a lower close and a dash an unchanged close.',
  ],
};
