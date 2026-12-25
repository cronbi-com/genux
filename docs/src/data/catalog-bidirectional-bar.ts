import type { ComponentDoc } from './catalog';
export const bidirectionalBarComponent: ComponentDoc = {
  slug: 'bidirectional-bar',
  title: 'BidirectionalBar',
  summary:
    'Compare two opposing amounts per category around one centre line, on a single shared scale.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/bidirectional-bar',
  whenToUse: [
    'When each category has two amounts that are naturally opposed, such as opened against closed.',
    'When the interesting reading is which side leads and by how much.',
    'Use a grouped bar chart for three or more series, because only two sides fit around one axis.',
  ],
  examples: [
    {
      id: 'teams',
      title: 'Opened against closed',
      description:
        'Both sides are drawn from one shared extent, so the comparison is honest. Each row publishes both amounts and states which side leads and by how much.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBidirectionalBar, { type GenUXBidirectionalRow } from '../src/react/GenUXBidirectionalBar';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-share.css';

export default function Example() {
  const { t } = useI18n();
  const rows: readonly GenUXBidirectionalRow[] = [
    { id: 'design', label: t('Design'), value: 128, counterValue: 96 },
    { id: 'engineering', label: t('Engineering'), value: 164, counterValue: 182 },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-share-example">
        <GenUXBidirectionalBar
          title={t('Reviews opened and closed')}
          description={t('Both sides share one scale, so the comparison stays honest.')}
          rows={rows}
          leftLabel={t('Opened')}
          rightLabel={t('Closed')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXBidirectionalBar draws native SVG on the shared ChartShare base. One extent covers both sides, and the lead is derived from the supplied amounts.',
  api: [
    {
      property: 'rows',
      type: 'readonly GenUXBidirectionalRow[]',
      defaultValue: 'Required',
      description:
        'One row per category, each with a unique id, a readable name and a finite amount on each side.',
    },
    {
      property: 'leftLabel / rightLabel',
      type: 'string / string',
      defaultValue: 'Required',
      description:
        'Names of the two sides. They head the two columns, name the two legend entries and appear in the stated lead.',
    },
    {
      property: 'emptyText',
      type: 'string',
      defaultValue: 'Localized text',
      description: 'Replaces the empty presentation when no row has been recorded.',
    },
  ],
  accessibility: [
    'Every row is a table row carrying both amounts and a sentence stating which side leads and by how much.',
    'The two sides are named in the legend and differ by fill as well as by position, so neither depends on colour.',
    'One radio per row moves the reading from the keyboard, and the current reading is announced politely.',
    'The drawing is hidden from assistive technology; the shared centre line carries no number of its own.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'A single shared extent is deliberate. Scaling each side to its own maximum would make the two sides look equal when they are not.',
    'Only two sides fit around one axis; a third series belongs in a grouped bar chart.',
  ],
};
