import type { ComponentDoc } from './catalog';
export const boxComponent: ComponentDoc = {
  slug: 'box',
  title: 'Box',
  summary: 'Compare medians, the middle half of the data and possible outliers.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/rect',
  whenToUse: [
    'Use a named group for each sample and a shared unit.',
    'Read the line inside the box as the median. Individual dots are potential outliers.',
  ],
  examples: [
    {
      id: 'fulfilment',
      title: 'Order preparation times',
      description: 'Compare the outlier with the upper whisker.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBox from '../src/react/GenUXBox';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example({ samples = 'hide' }: { samples?: 'hide' | 'show' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXBox
          showSamples={samples === 'show'}
          title={t('Order preparation times')}
          description={t(
            'One order in the north took 20 minutes. The median was four minutes.',
          )}
          unit={t('Minutes')}
          groups={[
            { label: t('North'), values: [2, 3, 3, 4, 4, 5, 5, 5, 20] },
            { label: t('South'), values: [3, 4, 5, 6, 7, 9] },
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'quartiles',
      title: 'Dispatch delays',
      description: 'Inspect interpolated quartiles in an even sample.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBox from '../src/react/GenUXBox';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-statistics.css';

export default function Example({ samples = 'hide' }: { samples?: 'hide' | 'show' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXBox
          showSamples={samples === 'show'}
          title={t('Dispatch delays')}
          description={t('The middle two delays are 4 and 6 minutes. The median is 5.')}
          unit={t('Minutes')}
          groups={[{ label: t('North'), values: [2, 4, 6, 8] }]}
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
    'Quartiles use linear interpolation at (n − 1) × p. Whiskers end at the outermost observations within 1.5 interquartile ranges of the box.',
  ],
};
