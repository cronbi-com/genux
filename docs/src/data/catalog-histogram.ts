import type { ComponentDoc } from './catalog';
export const histogramComponent: ComponentDoc = {
  slug: 'histogram',
  title: 'Histogram',
  summary: 'Count measurements in equal-width intervals.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/rect',
  whenToUse: [
    'Supply raw measurements in one unit.',
    'Compare interval counts and check that their sum equals the sample size.',
  ],
  examples: [
    {
      id: 'delivery',
      title: 'Delivery times',
      description: 'Change the interval count without changing the measurements.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXHistogram from '../src/react/GenUXHistogram';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXHistogram
        title="Delivery times"
        description="Seven deliveries took between zero and forty minutes."
        label="Minutes"
        values={[0, 5, 10, 15, 19, 30, 40]}
        bins={4}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'fixed',
      title: 'Equal package weights',
      description: 'Inspect a distribution with no variation.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXHistogram from '../src/react/GenUXHistogram';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXHistogram
        title="Equal package weights"
        description="All four packages weigh 2 kg."
        label="Weight (kg)"
        values={[2, 2, 2, 2]}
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
      property: 'values',
      type: 'readonly number[]',
      description: 'Measurements in a single unit, before grouping.',
      defaultValue: 'Required',
    },
    {
      property: 'bins',
      type: 'number',
      description: 'Number of equal intervals from 1 to 50.',
      defaultValue: '5',
    },
    {
      property: 'label',
      type: 'string',
      description: 'Unit for the measured intervals.',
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
    'Each interval includes its lower edge. The final interval includes both edges. A constant sample occupies one interval.',
  ],
};
