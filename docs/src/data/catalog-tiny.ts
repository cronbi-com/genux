import type { ComponentDoc } from './catalog';
export const tinyComponent: ComponentDoc = {
  slug: 'tiny',
  title: 'Tiny',
  summary: 'Summarize a short series or a completion percentage inside a card.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg',
  whenToUse: [
    'Use one series and keep the latest period visible.',
    'Choose a full-size chart when comparing several series or reading axes.',
  ],
  examples: [
    {
      id: 'line',
      title: 'Recent visits',
      description: 'Open the table to review the previous days.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTiny from '../src/react/GenUXTiny';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXTiny
        title={'Recent visits'}
        description={'Friday has no reading yet.'}
        variant="line"
        categoryLabel={'Day'}
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={{ id: 'total', label: 'Visits', values: [160,192,144,228,null] }}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'area',
      title: 'Daily shipments',
      description: 'Use a small filled chart for a single total over time.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTiny from '../src/react/GenUXTiny';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXTiny
        title={'Daily shipments'}
        description={'Shipment volume rose after Tuesday.'}
        variant="area"
        categoryLabel={'Day'}
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={{ id: 'total', label: 'Shipments', values: [24,16,22,35,48] }}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'column',
      title: 'New customers',
      description: 'Compare the individual days in a compact column chart.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTiny from '../src/react/GenUXTiny';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXTiny
        title={'New customers'}
        description={'The most customers joined on Wednesday.'}
        variant="column"
        categoryLabel={'Day'}
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={{ id: 'total', label: 'Customers', values: [28,35,58,33,46] }}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'progress',
      title: 'Packing progress',
      description: 'Reset the percentage and then clear the data.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTiny from '../src/react/GenUXTiny';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXTiny
        title={'Packing progress'}
        description={'76% of the orders are packed.'}
        variant="progress"
        categoryLabel={'Day'}
        categories={['Today']}
        series={{ id: 'total', label: 'Packed (%)', values: [76] }}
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
      defaultValue: 'Required',
      description: 'Names the figure and its full data table.',
    },
    {
      property: 'description',
      type: 'string',
      defaultValue: 'Required',
      description: 'Explain the trend, unit and relevant gaps in plain language.',
    },
    {
      property: 'categories',
      type: 'readonly string[]',
      defaultValue: 'Required',
      description: 'Give one label per value, in display order.',
    },
    {
      property: 'series',
      type: "GenUXTinyProps['series']",
      description: 'Supply an id, a label and one number or null per category.',
      defaultValue: 'Required',
    },
    {
      property: 'variant',
      type: "'line' | 'area' | 'column' | 'progress'",
      description: 'Choose a sparkline, filled area, columns or a single percentage.',
      defaultValue: "'line'",
    },
    {
      property: 'categoryLabel',
      type: 'string',
      defaultValue: 'Category',
      description: 'Heading for the first column of the table.',
    },
    {
      property: 'emptyText',
      type: 'string',
      defaultValue: 'Localized message',
      description: 'Explanation shown when there are no measurements.',
    },
  ],
  accessibility: [
    'Open the data table with Enter or Space to read all periods.',
    'A caption, row and column headings and every recorded value are available in the table.',
  ],
  notes: [
    'Progress takes one percentage from 0 to 100. Missing data never falls back to the previous period.',
  ],
};
