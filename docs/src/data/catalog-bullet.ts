import type { ComponentDoc } from './catalog';
export const bulletComponent: ComponentDoc = {
  slug: 'bullet',
  title: 'Bullet',
  summary:
    'Compare what happened with what was aimed at on one shared scale, with the gap to the target published as text.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/bullet',
  whenToUse: [
    'When a measure only means something next to its target, such as reviews finished against a goal.',
    'When several measures share one scale and belong in the same compact view.',
    'Use a gauge for a single value with no target, and a bar chart when the target is irrelevant.',
  ],
  examples: [
    {
      id: 'targets',
      title: 'Against the target',
      description:
        'Each measure publishes its amount, its target and the gap as both a difference and a share. Optional qualitative bands give the scale meaning without becoming the reading.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBullet, { type GenUXBulletMeasure } from '../src/react/GenUXBullet';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-share.css';

export default function Example() {
  const { t } = useI18n();
  const measures: readonly GenUXBulletMeasure[] = [
    { id: 'reviews', label: t('Reviews finished'), value: 184, target: 200 },
    { id: 'decisions', label: t('Decisions recorded'), value: 212, target: 180 },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-share-example">
        <GenUXBullet
          title={t('This quarter against its targets')}
          description={t('What happened, what was aimed at, and the gap between them.')}
          measures={measures}
          bands={[
            { label: t('Behind'), upTo: 120 },
            { label: t('On track'), upTo: 190 },
            { label: t('Ahead'), upTo: 240 },
          ]}
          valueLabel={t('Done')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXBullet draws native SVG on the shared ChartShare base. The gap to the target is derived from the supplied amounts, so the drawing and the table always agree.',
  api: [
    {
      property: 'measures',
      type: 'readonly GenUXBulletMeasure[]',
      defaultValue: 'Required',
      description:
        'One row per measure, each with a unique id, a readable name, a finite amount and a required finite target. A measure without a target belongs in a different chart.',
    },
    {
      property: 'bands',
      type: 'readonly { label: string; upTo: number }[]',
      defaultValue: 'undefined',
      description:
        'Shared qualitative bands, lowest first, as upper bounds on the same scale. Each band is named in the legend; a band is never the value itself.',
    },
    {
      property: 'valueLabel / targetLabel',
      type: 'string / string',
      defaultValue: 'Localized text',
      description: 'Headings of the amount and target columns.',
    },
    {
      property: 'emptyText',
      type: 'string',
      defaultValue: 'Localized text',
      description: 'Replaces the empty presentation when no measure has been recorded.',
    },
  ],
  accessibility: [
    'Every measure is a table row with its amount, its target and the gap stated both as a difference and as a share of the target.',
    'Bands are named in the legend with their upper bound, so a shaded area never has to be interpreted from its colour.',
    'One radio per measure moves the reading from the keyboard, and the current reading is announced politely.',
    'The measured bar and the target marker differ in shape as well as in colour, and the drawing is hidden from assistive technology.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'All measures share one scale, which is the point of the chart. A per-row scale would make the rows incomparable.',
    'Bands are presentation only. They set no threshold and trigger nothing.',
  ],
};
