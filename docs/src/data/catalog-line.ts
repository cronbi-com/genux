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
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example({
  interpolation = 'linear',
  markers = 'all',
}: { interpolation?: 'linear' | 'step'; markers?: 'all' | 'selected' } = {}) {
  const { t } = useI18n();
  const week = [t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri'), t('Sat'), t('Sun')];
  const weekdays = week.slice(0, 5);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXLine
          interpolation={interpolation}
          markers={markers}
          title={t('Daily orders')}
          description={t('Orders peaked on Thursday. Select a day to read its total.')}
          categories={weekdays}
          categoryLabel={t('Day')}
          series={[{ id: 'orders', label: t('Orders'), values: [62, 84, 73, 112, 98] }]}
        />
      </div>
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
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example({
  interpolation = 'linear',
  markers = 'all',
}: { interpolation?: 'linear' | 'step'; markers?: 'all' | 'selected' } = {}) {
  const { t } = useI18n();
  const week = [t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri'), t('Sat'), t('Sun')];
  const weekdays = week.slice(0, 5);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXLine
          interpolation={interpolation}
          markers={markers}
          title={t('Orders by channel')}
          description={t(
            'The app led on weekdays. Website orders overtook it on Saturday.',
          )}
          categories={week}
          categoryLabel={t('Day')}
          series={[
            {
              id: 'app',
              label: t('Mobile app'),
              values: [1248, 1380, 1150, 1520, 1610, 1330, 1120],
            },
            {
              id: 'web',
              label: t('Website'),
              values: [920, 1120, 940, 1190, 1420, 1570, 1490],
            },
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'gaps',
      title: 'Gaps and negative values',
      description: 'Restore the missing measurement to connect the two segments.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXLine from '../src/react/GenUXLine';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example({
  interpolation = 'linear',
  markers = 'all',
}: { interpolation?: 'linear' | 'step'; markers?: 'all' | 'selected' } = {}) {
  const { t } = useI18n();
  const [restored, setRestored] = useState(false);
  const week = [t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri'), t('Sat'), t('Sun')];
  const weekdays = week.slice(0, 5);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXLine
          interpolation={interpolation}
          markers={markers}
          title={t('Daily change in stock')}
          description={t(
            restored
              ? 'Wednesday added five units. Thursday had no change.'
              : 'Wednesday was not recorded. Stock fell on Tuesday and was unchanged on Thursday.',
          )}
          categoryLabel={t('Day')}
          categories={weekdays}
          series={[
            { id: 'stock', label: t('Units'), values: [14, -6, restored ? 5 : null, 0, 9] },
          ]}
        />
        <GenUXButton
          fill="outline"
          size="sm"
          text={t(restored ? 'Remove Wednesday value' : 'Restore missing value')}
          onClick={() => setRestored(!restored)}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'empty',
      title: 'Empty data and zero',
      description: 'Compare a period without observations to three measured zeroes.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXLine from '../src/react/GenUXLine';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';

export default function Example({
  interpolation = 'linear',
  markers = 'all',
}: { interpolation?: 'linear' | 'step'; markers?: 'all' | 'selected' } = {}) {
  const { t } = useI18n();
  const [loaded, setLoaded] = useState(false);
  const week = [t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri'), t('Sat'), t('Sun')];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXLine
          interpolation={interpolation}
          markers={markers}
          title={t('Returned items')}
          description={t(
            loaded
              ? 'No items were returned on any of the three days.'
              : 'Return counts have not arrived for this period.',
          )}
          categoryLabel={t('Day')}
          categories={loaded ? week.slice(0, 3) : []}
          series={
            loaded ? [{ id: 'items', label: t('Items returned'), values: [0, 0, 0] }] : []
          }
        />
        <GenUXButton
          size="sm"
          fill="outline"
          text={t(loaded ? 'Clear values' : 'Load zero values')}
          onClick={() => setLoaded(!loaded)}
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
