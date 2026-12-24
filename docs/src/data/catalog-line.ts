import type { ComponentDoc } from './catalog';
export const lineComponent: ComponentDoc = {
  slug: 'line',
  title: 'Line',
  summary:
    'Follow changes over time, compare series on one scale and read the exact values in a table.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/line',
  whenToUse: [
    'Use a line for an ordered sequence of equally spaced periods.',
    'Give each series the same unit. Describe the most important change above the plot.',
  ],
  examples: [
    {
      id: 'orders',
      title: 'Daily orders',
      description: 'Choose a day to inspect its value below the plot.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXLine from '../src/react/GenUXLine';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXLine
        title="Daily orders"
        description="Orders peaked on Thursday."
        categoryLabel="Day"
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={[{ id: 'orders', label: 'Orders', values: [62, 84, 73, 112, 98] }]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'channels',
      title: 'Channel comparison',
      description: 'Compare lines using their markers and stroke patterns.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXLine from '../src/react/GenUXLine';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXLine
        title="Orders by channel"
        description="Website orders overtook the app on Saturday."
        categoryLabel="Day"
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        series={[
          {
            id: 'app',
            label: 'Mobile app',
            values: [1248, 1380, 1150, 1520, 1610, 1330, 1120],
          },
          {
            id: 'web',
            label: 'Website',
            values: [920, 1120, 940, 1190, 1420, 1570, 1490],
          },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'gaps',
      title: 'Gaps and negative values',
      description: 'Restore the missing measurement to connect the two segments.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXLine from '../src/react/GenUXLine';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXLine
        title="Daily change in stock"
        description="Stock fell on Tuesday. Wednesday was not recorded."
        categoryLabel="Day"
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={[{ id: 'stock', label: 'Units', values: [14, -6, null, 0, 9] }]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'empty',
      title: 'Empty data and zero',
      description: 'Compare a period without observations to three measured zeroes.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXLine from '../src/react/GenUXLine';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXLine
        title="Returned items"
        description="Return counts have not arrived for this period."
        categoryLabel="Day"
        categories={[]}
        series={[]}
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
      description: 'Supply labels in display order. Every period takes the same horizontal space.',
    },
    {
      property: 'series',
      type: 'readonly GenUXLineSeries[]',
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
    'Lines use four repeating combinations of strokes and point shapes. Keep comparisons short.',
    'The chart uses native SVG in the current GenUX theme. A missing period is never interpolated.',
  ],
};
