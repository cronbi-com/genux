import type { ComponentDoc } from './catalog';
export const areaComponent: ComponentDoc = {
  slug: 'area',
  title: 'Area',
  summary: 'See how volume changes over equally spaced periods with a fill down to zero.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path',
  whenToUse: [
    'Compare totals over time using the same unit.',
    'Keep the number of series small so the fills remain visible.',
  ],
  examples: [
    {
      id: 'orders',
      title: 'Order volume',
      description: 'Select a day to read the exact count.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXArea from '../src/react/GenUXArea';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXArea
        title={'Order volume'}
        description={'Orders peaked on Thursday at 112.'}
        categoryLabel={'Day'}
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={[{ id: 'total', label: 'Orders', values: [62,84,73,112,98] }]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'gaps',
      title: 'Incomplete visit data',
      description: 'Restore the missing count and inspect the filled area.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXArea from '../src/react/GenUXArea';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXArea
        title={'Incomplete visit data'}
        description={'Wednesday was not recorded. The shaded regions stop at the gap.'}
        categoryLabel={'Day'}
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={[{ id: 'total', label: 'Visits', values: [28,40,null,62,55] }]}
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
      type: 'readonly GenUXAreaSeries[]',
      defaultValue: 'Required',
      description: 'Give each series a unique id, a label and a values array.',
    },
    {
      property: 'series[].values',
      type: 'readonly (number | null)[]',
      defaultValue: 'Required',
      description:
        'Use one number per period. A null leaves a gap and a zero stays on the baseline.',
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
    'Tab to the selected period and use the arrow keys to change it. The result is announced below the plot.',
    'A caption, row and column headings and every recorded value are available in the table.',
  ],
  notes: [
    'Missing observations break both the outline and the fill. Isolated values appear as points.',
  ],
};
