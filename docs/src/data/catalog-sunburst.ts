import type { ComponentDoc } from './catalog';
export const sunburstComponent: ComponentDoc = {
  slug: 'sunburst',
  title: 'Sunburst',
  summary:
    'Show a hierarchy as rings, where each ring is one level and an angle is a share of its parent.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/sunburst',
  whenToUse: [
    'When the shape of a hierarchy matters as much as its amounts, such as how a total splits level by level.',
    'When two or three levels are enough; deeper rings become unreadable.',
    'Use a treemap when the parts are many and flat, and a bar chart when exact amounts must be compared.',
  ],
  examples: [
    {
      id: 'records',
      title: 'Levels as rings',
      description:
        'The innermost ring holds the top level and each outer ring its children. Angles are hard to compare by eye, so every part publishes its amount and its share as text.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSunburst from '../src/react/GenUXSunburst';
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
    {
      id: 'records',
      label: t('Records'),
      children: [{ id: 'active', label: t('Active records'), value: 310 }],
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-nest-example">
        <GenUXSunburst
          title={t('Records by area')}
          description={t('Each ring is one level; an angle is a share of its parent.')}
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
    'GenUXSunburst draws native SVG on the shared ChartNest base. Ring thickness follows the depth of the supplied tree, and the hole keeps the innermost ring readable.',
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
    'Every segment is a table row named by its full trail, with its amount and its share of the whole.',
    'One radio per part moves the reading from the keyboard, and the current reading is announced politely.',
    'A branch ring and a leaf ring differ by fill, and the active segment is outlined as well as filled.',
    'The drawing is hidden from assistive technology; no angle has to be interpreted to read a number.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'Ring thickness is shared across the levels, so a deep tree thins every ring rather than hiding one.',
    'Angles are measured from the twelve o’clock position; the direction is presentation, not data.',
  ],
};
