import type { ComponentDoc } from './catalog';
export const funnelComponent: ComponentDoc = {
  slug: 'funnel',
  title: 'Funnel',
  summary:
    'Show how many people reach each stage of a journey, with the share and the drop between stages published as text.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/funnel',
  whenToUse: [
    'For an ordered journey where every stage is a subset of the one before it.',
    'When the interesting number is the drop between two stages, not the stage totals alone.',
    'Use a bar chart when the stages are independent, because a funnel implies that each stage contains the next.',
  ],
  examples: [
    {
      id: 'review',
      title: 'Where people stop',
      description:
        'Each stage publishes its amount, its share of the first stage and the drop since the previous stage. The trapezoid is decorative: no reading depends on comparing two widths by eye.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFunnel, { type GenUXFunnelStage } from '../src/react/GenUXFunnel';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-share.css';

export default function Example() {
  const { t } = useI18n();
  const stages: readonly GenUXFunnelStage[] = [
    { id: 'visits', label: t('Opened the collection'), value: 4200 },
    { id: 'search', label: t('Searched a section'), value: 2640 },
    { id: 'open', label: t('Opened a record'), value: 1180 },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-share-example">
        <GenUXFunnel
          title={t('Review funnel')}
          description={t('How many people reach each stage of a collection review.')}
          stages={stages}
          stageLabel={t('People')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'empty',
      title: 'No observations',
      description:
        'An empty funnel says so instead of drawing an empty shape, and the table stays available for whatever has been recorded.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFunnel from '../src/react/GenUXFunnel';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-share.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-share-example">
        <GenUXFunnel
          title={t('Review funnel')}
          description={t('How many people reach each stage of a collection review.')}
          stages={[]}
          emptyText={t('No stage has been measured yet.')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXFunnel draws native SVG on the shared ChartShare base, which owns the validation, the readable table and the announced reading for this whole chart family.',
  api: [
    {
      property: 'title / description',
      type: 'string / string',
      defaultValue: 'Required',
      description:
        'What the chart measures and how to read it. Both appear above the drawing and in the published table.',
    },
    {
      property: 'stages',
      type: 'readonly GenUXFunnelStage[]',
      defaultValue: 'Required',
      description:
        'Stages in the order people pass through them, each with a unique id, a readable name and a finite amount. A duplicate id or a non-finite amount shows an explanation instead of a chart.',
    },
    {
      property: 'stageLabel',
      type: 'string',
      defaultValue: 'Localized text',
      description: 'Heading of the amount column, such as People or Sessions.',
    },
    {
      property: 'emptyText',
      type: 'string',
      defaultValue: 'Localized text',
      description: 'Replaces the empty presentation when no stage has been measured.',
    },
  ],
  accessibility: [
    'Every stage is a row of the published table, with its amount, its share of the first stage and the drop since the previous one.',
    'One radio per stage moves the reading from the keyboard, and the current reading is announced politely.',
    'The active stage is marked by an outline as well as by opacity, so it survives colour loss.',
    'The drawing is hidden from assistive technology; it never carries a number of its own.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'A funnel claims that each stage contains the next. Independent amounts belong in a bar chart instead.',
    'Shares and drops are computed from the supplied amounts only; nothing is inferred or smoothed.',
  ],
};
