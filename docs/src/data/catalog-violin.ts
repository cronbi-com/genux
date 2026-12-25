import type { ComponentDoc } from './catalog';
export const violinComponent: ComponentDoc = {
  slug: 'violin',
  title: 'Violin',
  summary: 'Compare the shapes of measured distributions on a shared scale.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path',
  whenToUse: [
    'Width shows relative density within each sample. Check sample size in the table.',
    'The dot marks the median and the inner stroke spans the middle half of the sample.',
  ],
  examples: [
    {
      id: 'duration',
      title: 'Time at checkout',
      description: 'Compare the two shapes and inspect their measurements.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXViolin from '../src/react/GenUXViolin';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example({
  samples = 'hide',
  bandwidth = 1,
}: { samples?: 'hide' | 'show'; bandwidth?: 1 | 0.5 | 2 } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXViolin
          showSamples={samples === 'show'}
          bandwidth={bandwidth}
          title={t('Time at checkout')}
          description={t('The second group has a higher median checkout time.')}
          unit={t('Seconds')}
          groups={[
            { label: t('Mobile app'), values: [12, 13, 14, 14, 14, 15, 16, 17, 20, 22] },
            { label: t('Website'), values: [14, 15, 16, 19, 20, 21, 21, 22] },
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'constant',
      title: 'Identical durations',
      description: 'Read the median when all observations coincide.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXViolin from '../src/react/GenUXViolin';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example({
  samples = 'hide',
  bandwidth = 1,
}: { samples?: 'hide' | 'show'; bandwidth?: 1 | 0.5 | 2 } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXViolin
          showSamples={samples === 'show'}
          bandwidth={bandwidth}
          title={t('Identical durations')}
          description={t('Each of the three orders took six minutes.')}
          unit={t('Minutes')}
          groups={[{ label: t('North'), values: [6, 6, 6] }]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'showSamples',
      type: 'boolean',
      defaultValue: 'false',
      description:
        'Plot individual observations beside the summary and include their values in the table.',
    },
    {
      property: 'bandwidth',
      type: '0.5 | 1 | 2',
      defaultValue: '1',
      description: 'Multiply the Scott bandwidth. The original values and quartiles stay fixed.',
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
      property: 'groups',
      type: 'readonly { label: string; values: readonly number[] }[]',
      description: 'Each named group needs at least one finite measurement.',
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
    'Gaussian density uses Scott’s bandwidth and stops at the observed extremes. Width is normalized per group. A constant sample is shown as one point.',
  ],
};
