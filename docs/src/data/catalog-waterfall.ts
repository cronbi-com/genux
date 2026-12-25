import type { ComponentDoc } from './catalog';
export const waterfallComponent: ComponentDoc = {
  slug: 'waterfall',
  title: 'Waterfall',
  summary:
    'Show how a total was reached, step by step, with the running total after each rise and fall published as text.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/waterfall',
  whenToUse: [
    'When the question is how a closing total came about, not only what it is.',
    'When rises and falls alternate and their order matters.',
    'Use a bar chart for independent amounts, because a waterfall implies one running sum.',
  ],
  examples: [
    {
      id: 'records',
      title: 'How the total was reached',
      description:
        'Every step publishes its own change and the running total it produces, and the closing total is a row of its own. Rises and falls differ by fill and outline, not by colour alone.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWaterfall, { type GenUXWaterfallStep } from '../src/react/GenUXWaterfall';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-share.css';

export default function Example({ start = 0 }: { start?: number } = {}) {
  const { t } = useI18n();
  const steps: readonly GenUXWaterfallStep[] = [
    { id: 'opened', label: t('Opened records'), value: 420 },
    { id: 'merged', label: t('Merged duplicates'), value: -86 },
    { id: 'archived', label: t('Archived'), value: -140 },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-share-example">
        <GenUXWaterfall
          title={t('Record count this quarter')}
          description={t('Every rise and fall between the opening and the closing total.')}
          steps={steps}
          start={start}
          stepLabel={t('Change')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXWaterfall draws native SVG on the shared ChartShare base. The running total is computed from the supplied steps and published as a column, so the chart and the table can never disagree.',
  api: [
    {
      property: 'steps',
      type: 'readonly GenUXWaterfallStep[]',
      defaultValue: 'Required',
      description:
        'Steps in the order they happen, each with a unique id, a readable name and a finite change. A rise is positive and a fall is negative.',
    },
    {
      property: 'start',
      type: 'number',
      defaultValue: '0',
      description:
        'Where the running total begins. The baseline is drawn at this value so a fall below it is visible.',
    },
    {
      property: 'stepLabel / totalLabel',
      type: 'string / string',
      defaultValue: 'Localized text',
      description:
        'Headings of the change column and of the closing total row. The closing row is always present.',
    },
    {
      property: 'emptyText',
      type: 'string',
      defaultValue: 'Localized text',
      description: 'Replaces the empty presentation when no step has been recorded.',
    },
  ],
  accessibility: [
    'Each step is a table row carrying both its change and the running total it produces; the closing total is its own row.',
    'One radio per step moves the reading from the keyboard, and the current reading is announced politely.',
    'A rise, a fall and the closing total differ by fill and outline, so the direction survives colour loss.',
    'The drawing is hidden from assistive technology; every number comes from the table.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'The running total is derived, never supplied, so a hand-written total cannot drift from the steps.',
    'A waterfall implies one running sum. Independent amounts belong in a bar chart.',
  ],
};
