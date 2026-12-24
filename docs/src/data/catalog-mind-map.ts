import type { ComponentDoc } from './catalog';

/** MindMap entry; GenUXMindMap wraps the native Ant Design Charts component. */
export const mindMapComponents: ComponentDoc[] = [
  {
    slug: 'mind-map',
    title: 'Mind map',
    summary: 'Ideas on both sides of one subject.',
    antdComponent: 'Charts MindMap',
    category: 'Diagrams',
    sourceUrl: 'https://charts.ant.design/en/components/graphs/mind-map',
    whenToUse: [
      'Use it to collect ideas around one subject, for example in a meeting.',
      'Use Fishbone when the ideas are causes of one problem.',
      'Use Indented tree when the order of the items matters.',
    ],
    examples: [
      {
        id: 'ideas',
        title: 'Ideas around a subject',
        description: 'The first item stands in the middle; its children go to both sides.',
        code: `import GenUXMindMap from '../src/react/GenUXMindMap';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-graph.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXMindMap
      title="Opening the new shop"
      data={{
        id: 'shop', label: 'New shop',
        children: [
          { id: 'place', label: 'Place', children: [{ id: 'rent', label: 'Rent' }] },
          { id: 'people', label: 'People', children: [{ id: 'hire', label: 'Hiring' }] },
        ],
      }}
    />
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXMindMap uses the installed Ant Design Charts 2.1.1 MindMap for the layout and the links. A narrow place uses the native IndentedTree with the same data.',
    api: [
      {
        property: 'data',
        type: 'GenUXTreeNode',
        defaultValue: 'Required',
        description: 'The first item with id, label, detail, kind and children.',
      },
      {
        property: 'defaultExpandLevel',
        type: 'number',
        defaultValue: '—',
        description: 'Levels that are open at the start. Setting it adds a button to every branch.',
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
        type: "'default' | 'linear' | 'boxed'",
        defaultValue: "'default'",
        description: 'Not offered; the items look the same in every diagram.',
      },
      {
        property: 'direction',
        type: "'left' | 'right' | 'alternate'",
        defaultValue: "'alternate'",
        description: 'Always to both sides; a narrow place uses an indented tree.',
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
      'A branch button tells its open state. Closed items leave the drawing and stay in the table.',
    ],
    notes: [
      'In a narrow place the same data appears as an indented tree, so nothing has to be scrolled sideways.',
      'One to three words for each idea keep the map easy to read.',
      'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
      'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
      'Import it from genux/graphs. The base genux entry never loads the drawing library.',
    ],
  },
];
