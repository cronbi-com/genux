import type { ComponentDoc } from './catalog';
export const dualAxesComponent: ComponentDoc = {
  slug: 'dual-axes',
  title: 'DualAxes',
  summary: 'Compare a count and a rate over the same periods using two labelled axes.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg',
  whenToUse: [
    'Use columns against the left axis and a line against the right axis.',
    'Name the unit of each series. A crossing does not imply equal values.',
  ],
  examples: [
    {
      id: 'conversion',
      title: 'Orders and conversion',
      description: 'Read orders on the left and the percentage on the right.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDualAxes from '../src/react/GenUXDualAxes';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example({
  interpolation = 'linear',
  markers = 'all',
}: { interpolation?: 'linear' | 'step'; markers?: 'all' | 'selected' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXDualAxes
          interpolation={interpolation}
          markers={markers}
          title={t('Orders and conversion')}
          description={t('Orders peaked on Thursday. Conversion was highest on Friday.')}
          categoryLabel={t('Day')}
          categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
          columns={{ id: 'total', label: t('Orders'), values: [120, 180, 145, 200, 165] }}
          line={{ id: 'rate', label: t('Conversion (%)'), values: [1.5, 2.5, 2, 3, 4] }}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'returns',
      title: 'Returns and return rate',
      description: 'Choose a day with one missing measurement.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXDualAxes from '../src/react/GenUXDualAxes';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example({
  interpolation = 'linear',
  markers = 'all',
}: { interpolation?: 'linear' | 'step'; markers?: 'all' | 'selected' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXDualAxes
          interpolation={interpolation}
          markers={markers}
          title={t('Returns and return rate')}
          description={t('Wednesday has a count but no rate. Friday has only a rate.')}
          categoryLabel={t('Day')}
          categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
          columns={{
            id: 'total',
            label: t('Items returned'),
            values: [8, 16, 12, 15, null],
          }}
          line={{ id: 'rate', label: t('Return rate (%)'), values: [3, 4, null, 5, 3.5] }}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'interpolation',
      type: "'linear' | 'step'",
      defaultValue: 'linear',
      description:
        'Hold the previous value until the next observation in step mode. Gaps stay empty.',
    },
    {
      property: 'markers',
      type: "'all' | 'selected'",
      defaultValue: 'all',
      description: 'Keep every point or only the selected and isolated observations.',
    },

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
      property: 'columns',
      type: "GenUXDualAxesProps['columns']",
      description: 'The left axis measures the columns. Include the unit in the label.',
      defaultValue: 'Required',
    },
    {
      property: 'line',
      type: "GenUXDualAxesProps['line']",
      description: 'The right axis measures the line. Include the unit in the label.',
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
    'Tab to the selected period and use the arrow keys to change it. The result is announced below the plot.',
    'A caption, row and column headings and every recorded value are available in the table.',
  ],
  notes: [
    'The two scales share a zero position. Missing observations affect only their own series.',
  ],
};
