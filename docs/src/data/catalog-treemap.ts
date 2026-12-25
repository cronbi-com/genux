import type { ComponentDoc } from './catalog';
export const treemapComponent: ComponentDoc = {
  slug: 'treemap',
  title: 'Treemap',
  summary:
    'Show the parts of a whole as areas, with every amount and share published as text beside the drawing.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/treemap',
  whenToUse: [
    'When many parts share one whole and the relative size matters more than the exact order.',
    'When the parts nest, such as areas inside a workspace.',
    'Use a bar chart when people must compare exact amounts; areas are harder to compare than lengths.',
  ],
  examples: [
    {
      id: 'records',
      title: 'Shares as areas',
      description:
        'A leaf carries an amount and a branch is the sum of its children. Every part publishes its amount and its share of the whole, so two similar areas never have to be judged by eye.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTreemap from '../src/react/GenUXTreemap';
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
        <GenUXTreemap
          title={t('Records by area')}
          description={t('An amount becomes an area, never a length.')}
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
    'GenUXTreemap draws native SVG on the shared ChartNest base, which owns the validation, the flattened table and the announced reading for every hierarchy chart.',
  api: [
    {
      property: 'nodes',
      type: 'readonly GenUXChartNode[]',
      defaultValue: 'Required',
      description:
        'A tree of parts. Every node needs a unique id and a readable name; a leaf needs a finite amount that is not negative, and a branch derives its amount from its children.',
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
    'Every part is a table row named by its full trail, with its amount and its share of the whole.',
    'One radio per part moves the reading from the keyboard; a deeper part is indented in that list, so the level is visible without colour.',
    'A branch and a leaf differ by fill and outline, and the active part is outlined as well as filled.',
    'The drawing is hidden from assistive technology; every number comes from the table.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'A negative amount is refused: an area cannot show one, and drawing it would be a lie rather than a gap.',
    'The layout is squarified for readability. The order of the boxes is presentation; the amounts come from the table.',
  ],
};
