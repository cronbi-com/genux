import type { ComponentDoc } from './catalog';
export const scatterComponent: ComponentDoc = {
  slug: 'scatter',
  title: 'Scatter',
  summary: 'Inspect a pair of numerical observations for each item.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/circle',
  whenToUse: [
    'Use separate units for the horizontal and vertical axes.',
    'Select a label to inspect a point, including overlapping observations.',
  ],
  examples: [
    {
      id: 'stores',
      title: 'Store traffic and orders',
      description: 'Compare visit counts with orders.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXScatter from '../src/react/GenUXScatter';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example({
  shape = 'circle',
  radius = 5,
}: { shape?: 'circle' | 'square'; radius?: 5 | 3 | 7 } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXScatter
          shape={shape}
          radius={radius}
          title={t('Store traffic and orders')}
          description={t('The east store had the most orders.')}
          pointLabel={t('Store')}
          xLabel={t('Visits')}
          yLabel={t('Orders')}
          points={[
            { label: t('North'), x: 100, y: 8 },
            { label: t('South'), x: 120, y: 15 },
            { label: t('East'), x: 180, y: 24 },
            { label: t('West'), x: 200, y: 18 },
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'overlap',
      title: 'Overlapping measurements',
      description: 'Use the controls to inspect both records at the same position.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXScatter from '../src/react/GenUXScatter';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example({
  shape = 'circle',
  radius = 5,
}: { shape?: 'circle' | 'square'; radius?: 5 | 3 | 7 } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXScatter
          shape={shape}
          radius={radius}
          title={t('Overlapping measurements')}
          description={t('A and B share the same two measurements.')}
          pointLabel={t('Batch')}
          xLabel={t('Items')}
          yLabel={t('Packing time (min)')}
          points={[
            { label: 'A', x: 3, y: 4 },
            { label: 'B', x: 3, y: 4 },
            { label: 'C', x: 5, y: 7 },
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'shape',
      type: "'circle' | 'square'",
      defaultValue: 'circle',
      description: 'Draw circles or squares at the measured coordinates.',
    },
    {
      property: 'radius',
      type: '3 | 5 | 7',
      defaultValue: '5',
      description: 'Point radius or half the square width in pixels.',
    },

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
      property: 'xLabel',
      type: 'string',
      description: 'Unit and name for the horizontal axis.',
      defaultValue: 'Required',
    },
    {
      property: 'yLabel',
      type: 'string',
      description: 'Unit and name for the vertical axis.',
      defaultValue: 'Required',
    },
    {
      property: 'points',
      type: 'readonly { label: string; x: number; y: number }[]',
      description: 'Give each point a label and finite x and y coordinates.',
      defaultValue: 'Required',
    },
    {
      property: 'pointLabel',
      type: 'string',
      description: 'Name the rows and the point selector.',
      defaultValue: 'Observation',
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
    'Distances on both axes reflect the numerical values. An association alone cannot establish a cause.',
  ],
};
