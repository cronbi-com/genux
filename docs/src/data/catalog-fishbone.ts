import type { ComponentDoc } from './catalog';

/** Fishbone entry; GenUXFishbone wraps the native Ant Design Charts component. */
export const fishboneComponents: ComponentDoc[] = [
  {
    slug: 'fishbone',
    title: 'Fishbone',
    summary: 'One effect and its causes, grouped along a spine.',
    antdComponent: 'Charts Fishbone',
    category: 'Diagrams',
    sourceUrl: 'https://charts.ant.design/en/components/graphs/fishbone',
    whenToUse: [
      'Use it in a review to collect possible causes of one problem.',
      'Use Mind map for ideas that are not causes.',
      'Use Flow graph when one step leads to the next.',
    ],
    examples: [
      {
        id: 'causes',
        title: 'Causes of a problem',
        description:
          'The first item is the effect, its children are the groups and the next level holds the causes.',
        code: `import GenUXFishbone from '../src/react/GenUXFishbone';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-graph.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXFishbone
      title="Causes of late deliveries"
      data={{
        id: 'late', label: 'Late deliveries',
        children: [
          { id: 'people', label: 'People', children: [{ id: 'sick', label: 'Sick leave' }] },
          { id: 'place', label: 'Place', children: [{ id: 'traffic', label: 'Traffic' }] },
        ],
      }}
    />
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXFishbone uses the installed Ant Design Charts 2.1.1 Fishbone for the layout and the links. A narrow place uses the native IndentedTree with the same data.',
    api: [
      {
        property: 'data',
        type: 'GenUXTreeNode',
        defaultValue: 'Required',
        description: 'The first item with id, label, detail, kind and children.',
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
        property: 'type',
        type: "'cause' | 'decision'",
        defaultValue: "'cause'",
        description: 'Always cause: the effect stands at the right end of the spine.',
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
      'In a narrow place the same data appears as an indented tree, so nothing has to be scrolled sideways.',
      'The length of a bone has no meaning. Use kinds to mark causes that are confirmed.',
      'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
      'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
      'Import it from genux/graphs. The base genux entry never loads the drawing library.',
    ],
  },
];
