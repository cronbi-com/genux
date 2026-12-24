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
      code: `import { useState } from 'react';
import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBar from '../src/react/GenUXBar';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example({
  comparison = 'current',
  thickness = 14,
}: { comparison?: 'current' | 'both'; thickness?: 14 | 8 | 18 } = {}) {
  const { t } = useI18n();
  const [sorted, setSorted] = useState(false);
  const records = [
    { category: t('Home'), count: 175, previous: 163 },
    { category: t('Electronics'), count: 260, previous: 240 },
    { category: t('Office'), count: 108, previous: 121 },
    { category: t('Sports'), count: 215, previous: 205 },
  ];
  if (sorted) records.sort((a, b) => b.count - a.count);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXBar
          thickness={thickness}
          title={t('Orders by category')}
          description={t('Electronics leads with 260 orders.')}
          categoryLabel={t('Category')}
          categories={records.map((row) => row.category)}
          compareWith={
            comparison === 'both'
              ? {
                  id: 'previous',
                  label: t('Previous week'),
                  values: records.map((row) => row.previous),
                }
              : undefined
          }
          series={{
            id: 'total',
            label: t(comparison === 'both' ? 'This week' : 'Orders'),
            values: records.map((row) => row.count),
          }}
        />
        <GenUXButton
          size="sm"
          fill="outline"
          text={t(sorted ? 'Restore original order' : 'Sort by orders')}
          onClick={() => setSorted(!sorted)}
        />
      </div>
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
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart.css';
import '../src/styles/genux-line.css';
import '../src/styles/genux-chart-variants.css';

export default function Example({ thickness = 14 }: { thickness?: 14 | 8 | 18 } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-line-example">
        <GenUXBar
          thickness={thickness}
          title={t('Stock changes by warehouse')}
          description={t(
            'The east warehouse was unchanged. The west warehouse did not report.',
          )}
          categoryLabel={t('Warehouse')}
          categories={[t('North'), t('South'), t('East'), t('West')]}
          series={{ id: 'total', label: t('Stock change'), values: [24, -12, 0, null] }}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'compareWith',
      type: "GenUXBarProps['series']",
      defaultValue: 'undefined',
      description: 'Place a second labelled measure on the same scale for each category.',
    },
    {
      property: 'thickness',
      type: '8 | 14 | 18',
      defaultValue: '14',
      description: 'Set the thickness of the horizontal bars in pixels.',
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
