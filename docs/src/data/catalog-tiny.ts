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
import { GenUXCard } from '../src/react/cards/GenUXCard';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';
import '../src/styles/genux-card.css';

export default function Example({
  mini = 'line',
  tableMode = 'collapse',
}: { mini?: 'line' | 'area' | 'column'; tableMode?: 'collapse' | 'always' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <div className="genux-tiny-example">
          <GenUXCard title={t('Store summary')} density="compact" outlined>
            <GenUXTiny
              collapsibleTable={tableMode === 'collapse'}
              title={t('Recent visits')}
              description={t('Friday has no reading yet.')}
              variant={mini}
              categoryLabel={t('Day')}
              categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
              series={{
                id: 'total',
                label: t('Visits'),
                values: [160, 192, 144, 228, null],
              }}
            />
          </GenUXCard>
        </div>
      </div>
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
import { GenUXCard } from '../src/react/cards/GenUXCard';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';
import '../src/styles/genux-card.css';

export default function Example({
  tableMode = 'collapse',
}: { tableMode?: 'collapse' | 'always' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <div className="genux-tiny-example">
          <GenUXCard title={t('Store summary')} density="compact" outlined>
            <GenUXTiny
              collapsibleTable={tableMode === 'collapse'}
              title={t('Daily shipments')}
              description={t('Shipment volume rose after Tuesday.')}
              variant="area"
              categoryLabel={t('Day')}
              categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
              series={{ id: 'total', label: t('Shipments'), values: [24, 16, 22, 35, 48] }}
            />
          </GenUXCard>
        </div>
      </div>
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
import { GenUXCard } from '../src/react/cards/GenUXCard';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';
import '../src/styles/genux-card.css';

export default function Example({
  tableMode = 'collapse',
}: { tableMode?: 'collapse' | 'always' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <div className="genux-tiny-example">
          <GenUXCard title={t('Store summary')} density="compact" outlined>
            <GenUXTiny
              collapsibleTable={tableMode === 'collapse'}
              title={t('New customers')}
              description={t('The most customers joined on Wednesday.')}
              variant="column"
              categoryLabel={t('Day')}
              categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
              series={{ id: 'total', label: t('Customers'), values: [28, 35, 58, 33, 46] }}
            />
          </GenUXCard>
        </div>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'progress',
      title: 'Packing progress',
      description: 'Reset the percentage and then clear the data.',
      code: `import { useState } from 'react';
import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTiny from '../src/react/GenUXTiny';
import { GenUXCard } from '../src/react/cards/GenUXCard';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';
import '../src/styles/genux-card.css';

export default function Example({
  tableMode = 'collapse',
}: { tableMode?: 'collapse' | 'always' } = {}) {
  const { t } = useI18n();
  const [progress, setProgress] = useState<number | null>(76);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <div className="genux-tiny-example">
          <GenUXCard title={t('Store summary')} density="compact" outlined>
            <GenUXTiny
              collapsibleTable={tableMode === 'collapse'}
              title={t('Packing progress')}
              description={
                progress === null
                  ? t('Packing data has not arrived.')
                  : progress === 0
                    ? t('Packing has not started.')
                    : t('76% of the orders are packed.')
              }
              variant="progress"
              categoryLabel={t('Day')}
              categories={progress === null ? [] : [t('Today')]}
              series={{
                id: 'total',
                label: t('Packed (%)'),
                values: progress === null ? [] : [progress],
              }}
            />
          </GenUXCard>
        </div>
        <GenUXButton
          size="sm"
          fill="outline"
          text={t(
            progress === null
              ? 'Load progress'
              : progress === 0
                ? 'Clear values'
                : 'Reset progress',
          )}
          onClick={() => setProgress(progress === null ? 76 : progress === 0 ? null : 0)}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'collapsibleTable',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Use a disclosure for the values or leave the table visible.',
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
