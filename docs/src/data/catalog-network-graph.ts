import type { ComponentDoc } from './catalog';

/** NetworkGraph entry; GenUXNetworkGraph wraps the native Ant Design Charts component. */
export const networkGraphComponents: ComponentDoc[] = [
  {
    slug: 'network-graph',
    title: 'Network graph',
    summary: 'Items that are linked in any direction, without a first or a last one.',
    antdComponent: 'Charts NetworkGraph',
    category: 'Diagrams',
    sourceUrl: 'https://charts.ant.design/en/components/graphs/network-graph',
    whenToUse: [
      'Use it when the links themselves are the message, for example systems that share data.',
      'Use Organization chart or Indented tree when every item has one place above it.',
      'Use a table when there are more than about thirty items.',
    ],
    examples: [
      {
        id: 'systems',
        title: 'Systems that share data',
        description: 'The order of nodes and links does not matter.',
        code: `import GenUXNetworkGraph from '../src/react/GenUXNetworkGraph';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-graph.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXNetworkGraph
      title="Shop systems"
      nodes={[
        { id: 'orders', label: 'Orders' },
        { id: 'stock', label: 'Inventory' },
        { id: 'web', label: 'Web shop' },
      ]}
      links={[
        { source: 'web', target: 'orders' },
        { source: 'orders', target: 'stock' },
      ]}
    />
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXNetworkGraph uses the installed Ant Design Charts 2.1.1 NetworkGraph for the layout and the links. The items push each other apart until none of them overlap.',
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
      'The distance between two items has no meaning.',
      'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
      'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
      'Import it from genux/graphs. The base genux entry never loads the drawing library.',
    ],
  },
];
