import type { ComponentDoc } from './catalog';

/** FlowDirectionGraph entry; GenUXFlowDirectionGraph wraps the native Ant Design Charts component. */
export const flowDirectionGraphComponents: ComponentDoc[] = [
  {
    slug: 'flow-direction-graph',
    title: 'Flow direction graph',
    summary: 'Amounts that move from one place to the next; a wider link carries more.',
    antdComponent: 'Charts FlowDirectionGraph',
    category: 'Diagrams',
    sourceUrl: 'https://charts.ant.design/en/components/graphs/flow-direction-graph',
    whenToUse: [
      'Use it to show how much moves between places, for example visits, stock or money.',
      'Use Flow graph when only the order of the steps matters.',
      'Use Chart to compare amounts that do not move.',
    ],
    examples: [
      {
        id: 'amounts',
        title: 'Amounts between places',
        description: 'value sets the width of a link and stands beside it.',
        code: `import GenUXFlowDirectionGraph from '../src/react/GenUXFlowDirectionGraph';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-graph.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXFlowDirectionGraph
      title="Visits to the shop"
      nodes={[
        { id: 'search', label: 'Search' },
        { id: 'mail', label: 'Newsletter' },
        { id: 'product', label: 'Product page' },
      ]}
      links={[
        { source: 'search', target: 'product', value: 1400 },
        { source: 'mail', target: 'product', value: 350 },
      ]}
    />
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXFlowDirectionGraph uses the installed Ant Design Charts 2.1.1 FlowDirectionGraph for the layout and the links. Every value is also written as a number in the page language.',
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
      {
        property: 'transforms: map-edge-line-width',
        type: 'TransformOptions',
        defaultValue: '—',
        description: 'Always on: the width grows evenly from zero to the largest value.',
      },
    ],
    accessibility: [
      'Every item is a real button. The whole diagram is one Tab stop; arrow keys move to the closest item, Home and End to the first and the last one.',
      'Each item tells its links in words, and the line below the drawing shows them for the selected item.',
      'The drawn links are hidden from screen readers. The table below holds every item and every link.',
    ],
    notes: [
      'Use one unit for all values and name it in the title or the description.',
      'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
      'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
      'Import it from genux/graphs. The base genux entry never loads the drawing library.',
    ],
  },
];
