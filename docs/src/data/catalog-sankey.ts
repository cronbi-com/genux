import type { ComponentDoc } from './catalog';
export const sankeyComponent: ComponentDoc = {
  slug: 'sankey',
  title: 'Sankey',
  summary:
    'Show how an amount flows from one stage to the next, with every flow published as a row of its own.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/sankey',
  whenToUse: [
    'When the question is where an amount went, not only how much arrived.',
    'When a few stages split and merge, such as records moving through review.',
    'Use a funnel when every stage simply contains the next, and a bar chart when nothing flows.',
  ],
  examples: [
    {
      id: 'records',
      title: 'Where the records went',
      description:
        'Nodes are placed in columns by how far they are from a source, and a node is as tall as the amount passing through it. Every flow is a table row with its source, its target, its amount and its share.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSankey, { type GenUXSankeyLink, type GenUXSankeyNode } from '../src/react/GenUXSankey';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-chart-relation.css';

export default function Example() {
  const { t } = useI18n();
  const nodes: readonly GenUXSankeyNode[] = [
    { id: 'opened', label: t('Opened records') },
    { id: 'review', label: t('In review') },
    { id: 'decided', label: t('Decided') },
  ];
  const links: readonly GenUXSankeyLink[] = [
    { from: 'opened', to: 'review', value: 320 },
    { from: 'review', to: 'decided', value: 240 },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-relation-example">
        <GenUXSankey
          title={t('Records through review')}
          description={t('Every flow carries its amount from one stage to the next.')}
          nodes={nodes}
          links={links}
          valueLabel={t('Records')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXSankey draws native SVG and publishes the same accessible table as the other charts. Columns, node heights and ribbon positions are all derived from the supplied flows.',
  api: [
    {
      property: 'nodes',
      type: 'readonly GenUXSankeyNode[]',
      defaultValue: 'Required',
      description: 'Stages with a unique id and a readable name.',
    },
    {
      property: 'links',
      type: 'readonly GenUXSankeyLink[]',
      defaultValue: 'Required',
      description:
        'Flows with a known source, a known target and an amount that is finite and not negative. A flow onto its own node, or a loop between nodes, shows an explanation instead of a diagram.',
    },
    {
      property: 'title / description',
      type: 'string / string',
      defaultValue: 'Required',
      description: 'What the diagram measures and how to read it; both reach the published table.',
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
    'Every flow is a table row named “source to target”, with its amount and its share of everything that flows.',
    'One radio per flow moves the reading from the keyboard, and the current reading is announced politely.',
    'The read flow is outlined as well as made opaque, so it is distinguishable without colour.',
    'The drawing is hidden from assistive technology; no ribbon has to be followed to read a number.',
  ],
  notes: [
    'The chart uses native SVG in the current GenUX theme; no plotting library is added.',
    'A cycle is refused rather than drawn half way, because a looping flow has no honest column order.',
    'Flows leave and arrive in the order they are supplied, so a ribbon never crosses itself without reason.',
  ],
};
