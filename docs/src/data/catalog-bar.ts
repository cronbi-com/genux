import type { ComponentDoc } from './catalog';
export const barComponent: ComponentDoc = {
  slug: 'bar',
  title: 'Bar',
  summary: 'Rank categories or compare signed changes on a shared horizontal scale.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/rect',
  whenToUse: [
    'Use horizontal bars when category names need room.',
    'Keep a meaningful order or sort categories and values together.',
  ],
  examples: [
    {
      id: 'categories',
      title: 'Orders by category',
      description: 'Switch between the original order and a ranking.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBar from '../src/react/GenUXBar';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXBar
        title={'Orders by category'}
        description={'Electronics leads with 260 orders.'}
        categoryLabel={'Category'}
        categories={['Home', 'Electronics', 'Office', 'Sports']}
        series={{ id: 'total', label: 'Orders', values: [175,260,108,215] }}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'balance',
      title: 'Stock changes by warehouse',
      description: 'Compare gains and losses from a common zero.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBar from '../src/react/GenUXBar';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXBar
        title={'Stock changes by warehouse'}
        description={'The east warehouse was unchanged. The west warehouse did not report.'}
        categoryLabel={'Warehouse'}
        categories={['North', 'South', 'East', 'West']}
        series={{ id: 'total', label: 'Stock change', values: [24,-12,0,null] }}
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
      type: "GenUXBarProps['series']",
      description: 'Supply an id, a label and one number or null per category.',
      defaultValue: 'Required',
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
    'Read the category and its signed value together above each bar.',
    'A caption, row and column headings and every recorded value are available in the table.',
  ],
  notes: ['Each bar starts at zero. Losses extend left and gains extend right.'],
};
