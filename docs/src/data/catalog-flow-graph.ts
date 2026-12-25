import type { ComponentDoc } from './catalog';

/** FlowGraph entry; GenUXFlowGraph wraps the native Ant Design Charts component. */
export const flowGraphComponents: ComponentDoc[] = [
  {
    slug: 'flow-graph',
    title: 'Flow graph',
    summary: 'Steps and decisions in the order in which they happen.',
    antdComponent: 'Charts FlowGraph',
    category: 'Diagrams',
    sourceUrl: 'https://charts.ant.design/en/components/graphs/flow-graph',
    whenToUse: [
      'Use it when steps branch or meet again, for example in an approval or a return.',
      'Use Steps for one path that a person works through on the page.',
      'Use Flow direction graph when the amount on each link matters.',
    ],
    examples: [
      {
        id: 'steps',
        title: 'Steps in order',
        description: 'nodes holds the steps and links says which one comes next.',
        code: `import GenUXFlowGraph from '../src/react/GenUXFlowGraph';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-graph.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXFlowGraph
      title="Order to delivery"
      nodes={[
        { id: 'order', label: 'Order' },
        { id: 'pack', label: 'Pack' },
        { id: 'deliver', label: 'Deliver' },
      ]}
      links={[
        { source: 'order', target: 'pack' },
        { source: 'pack', target: 'deliver' },
      ]}
    />
  </GenUXProvider>;
}`,
      },
      {
        id: 'decision',
        title: 'A decision',
        description: 'kinds marks decisions and results, and a link label names the answer.',
        code: `import GenUXFlowGraph from '../src/react/GenUXFlowGraph';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-graph.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXFlowGraph
      title="Return of a product"
      kinds={[{ id: 'decision', label: 'Decision' }, { id: 'end', label: 'Result' }]}
      nodes={[
        { id: 'check', label: 'Is it damaged?', kind: 'decision' },
        { id: 'repair', label: 'Repair', kind: 'end' },
        { id: 'refund', label: 'Refund', kind: 'end' },
      ]}
      links={[
        { source: 'check', target: 'repair', label: 'Yes' },
        { source: 'check', target: 'refund', label: 'No' },
      ]}
    />
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXFlowGraph uses the installed Ant Design Charts 2.1.1 FlowGraph for the layout and the links. It also holds the shared base of all eight diagrams.',
    api: [
      {
        property: 'nodes',
        type: 'GenUXGraphNode[]',
        defaultValue: 'Required',
        description:
          'Items with id and label; detail adds a second line and kind names an entry of kinds.',
      },
      {
        property: 'links',
        type: 'GenUXGraphLink[]',
        defaultValue: 'Required',
        description: 'Pairs of source and target; label and value stand beside the link.',
      },
      {
        property: 'title',
        type: 'string',
        defaultValue: 'Required',
        description: 'Visible name of the diagram and of its table.',
      },
      {
        property: 'description',
        type: 'string',
        defaultValue: '—',
        description: 'One sentence that says what the diagram shows.',
      },
      {
        property: 'kinds',
        type: 'GenUXGraphKind[]',
        defaultValue: '—',
        description:
          'Up to four named kinds with id and label. Each one gets its own mark and a place in the legend.',
      },
      {
        property: 'selectedId / defaultSelectedId',
        type: 'string',
        defaultValue: '—',
        description: 'The pressed item from the page, or only the first one.',
      },
      {
        property: 'onSelect',
        type: '(id: string | undefined) => void',
        defaultValue: '—',
        description:
          'Runs once for each press. A second press clears the selection and gives undefined.',
      },
    ],
    nativeApi: [
      {
        property: 'direction',
        type: "'horizontal' | 'vertical'",
        defaultValue: "'horizontal'",
        description:
          'Set by the room: from left to right, and from top to bottom in a narrow place.',
      },
      {
        property: 'data / labelField',
        type: 'GraphData',
        defaultValue: '—',
        description:
          'Built from the GenUX data. The labels are drawn by GenUX buttons, not by the native nodes.',
      },
      {
        property: 'behaviors',
        type: 'BehaviorOptions',
        defaultValue: 'zoom, drag',
        description:
          'Not offered. Zoom would make the text too small and drag would take over page scrolling.',
      },
      {
        property: 'node / edge / layout',
        type: 'NodeOptions / EdgeOptions / LayoutOptions',
        defaultValue: '—',
        description: 'Set by GenUX from the measured items and the colours of the page.',
      },
      {
        property: 'animation',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Always off; a new layout appears at once.',
      },
    ],
    accessibility: [
      'Every item is a real button. The whole diagram is one Tab stop; arrow keys move to the closest item, Home and End to the first and the last one.',
      'Each item tells its links in words, and the line below the drawing shows them for the selected item.',
      'The drawn links are hidden from screen readers. The table below holds every item and every link.',
    ],
    notes: [
      'Write the answer of a decision on its links, for example Yes and No.',
      'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
      'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
      'Import it from genux/graphs. The base genux entry never loads the drawing library.',
    ],
  },
];
