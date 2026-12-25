import type { ComponentDoc } from './catalog';
export const circlePackingComponent: ComponentDoc = {
  slug: 'circle-packing',
  title: 'CirclePacking',
  summary: 'Show nested groups as circles inside circles, where only the area carries the amount.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/circle-packing',
  whenToUse: [
    'When the grouping itself is the message and the exact amounts are secondary.',
    'When a few groups each hold a few members, so the circles stay large enough to see.',
    'Use a treemap when space is tight, because circles leave gaps that rectangles do not.',
  ],
  examples: [
    {
      id: 'groups',
      title: 'Groups inside groups',
      description:
        'A circle’s area is proportional to its amount, so a group twice as large covers twice the area rather than twice the width. Where a circle sits carries no meaning.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCirclePacking from '../src/react/GenUXCirclePacking';
import type { GenUXChartNode } from '../src/react/ChartNest';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-nest.css';

export default function Example() {
  const { t } = useI18n();
  const nodes: readonly GenUXChartNode[] = [
    {
      id: 'studio',
      label: t('Studio'),
      children: [
        { id: 'design', label: t('Design'), value: 420 },
        { id: 'engineering', label: t('Engineering'), value: 680 },
      ],
    },
    { id: 'content', label: t('Content'), value: 240 },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-nest-example">
        <GenUXCirclePacking
          title={t('Records by group')}
          description={t('Only the area carries the amount; where a circle sits does not.')}
          nodes={nodes}
          valueLabel={t('Records')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXCirclePacking draws native SVG on the shared ChartNest base. A radius follows the square root of its amount, so the area, not the width, is proportional.',
  api: [
    {
      property: 'nodes',
      type: 'readonly GenUXChartNode[]',
      defaultValue: 'Required',
      description:
        'A tree of parts with unique ids and readable names. A leaf needs a finite amount that is not negative; a branch derives its amount from its children.',
    },
    {
      property: 'title / description',
      type: 'string / string',
      defaultValue: 'Required',
      description: 'What the chart measures and how to read it; both reach the published table.',
    },
    {
      property: 'valueLabel / emptyText',
      type: 'string / string',
      defaultValue: 'Localized text',
      description:
        'Heading of the amount column, and the text shown when nothing has been measured.',
    },
  ],
  accessibility: [
    'Every circle is a table row named by its full trail, with its amount and its share of the whole.',
    'One radio per part moves the reading from the keyboard; a deeper part is indented in that list.',
    'A group and a member differ by fill, and the active circle is outlined as well as filled.',
    'The drawing is hidden from assistive technology, and the documentation states that position carries no meaning.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'Children are placed on one ring inside their parent, largest first. The placement is deliberate presentation, not a measured position.',
    'A radius follows the square root of the amount. Scaling the radius directly would exaggerate large groups fourfold.',
  ],
};
