import type { ComponentDoc } from './catalog';

/** IndentedTree entry; GenUXIndentedTree wraps the native Ant Design Charts component. */
export const indentedTreeComponents: ComponentDoc[] = [
  {
    slug: 'indented-tree',
    title: 'Indented tree',
    summary: 'A hierarchy as indented lines; every branch opens and closes.',
    antdComponent: 'Charts IndentedTree',
    category: 'Diagrams',
    sourceUrl: 'https://charts.ant.design/en/components/graphs/indented-tree',
    whenToUse: [
      'Use it for folders, categories and other hierarchies with many items below each other.',
      'Use Menu when the items lead to pages.',
      'Use Organization chart when the levels should stand side by side.',
    ],
    examples: [
      {
        id: 'folders',
        title: 'Folders and files',
        description: 'defaultExpandLevel says how many levels are open at the start.',
        code: `import GenUXIndentedTree from '../src/react/GenUXIndentedTree';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-graph.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXIndentedTree
      title="Project folder"
      defaultExpandLevel={1}
      data={{
        id: 'project', label: 'Project',
        children: [
          { id: 'plans', label: 'Plans', children: [{ id: 'budget', label: 'Budget' }] },
          { id: 'contract', label: 'Contract' },
        ],
      }}
    />
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXIndentedTree uses the installed Ant Design Charts 2.1.1 IndentedTree for the layout and the links. The branch buttons are GenUX buttons.',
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
        defaultValue: 'Infinity',
        description: 'Levels that are open at the start. Every branch always has a button.',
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
        defaultValue: "'right'",
        description: 'Always to the right, so the lines read like a list.',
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
      'Three or four levels stay easy to follow. Give a deeper branch its own page.',
      'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
      'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
      'Import it from genux/graphs. The base genux entry never loads the drawing library.',
    ],
  },
];
