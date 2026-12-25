import type { ComponentDoc } from './catalog';
export const treeSelectComponent: ComponentDoc = {
  slug: 'tree-select',
  title: 'TreeSelect',
  summary:
    'Take a single or a multiple choice from a hierarchy inside one field, with the whole path searched and nothing committed while browsing.',
  antdComponent: 'TreeSelect',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/tree-select/',
  whenToUse: [
    'When a hierarchical choice belongs inside a form field rather than on the page.',
    'When leaf names repeat across branches and the full path is what makes a choice recognizable.',
    'Use Tree when the structure itself is the content, and Cascader for a level-by-level path.',
  ],
  examples: [
    {
      id: 'single',
      title: 'Choose one destination',
      description:
        'The caller owns the value. Opening a branch never commits a choice; search matches the whole path, so two leaves named Design stay apart.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTreeSelect from '../src/react/GenUXTreeSelect';
import type { GenUXTreeNode } from '../src/react/GenUXTreeData';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-tree-select.css';

const options: readonly GenUXTreeNode[] = [
  {
    key: 'studio',
    label: 'Studio',
    children: [
      { key: 'studio-design', label: 'Design', detail: 'Design system reviews' },
      { key: 'studio-engineering', label: 'Engineering', detail: 'Release quality' },
    ],
  },
  {
    key: 'records',
    label: 'Records',
    children: [{ key: 'records-design', label: 'Design', detail: 'Archived design records' }],
  },
];

export default function Example() {
  const { t } = useI18n();
  const [destination, setDestination] = useState<string | null>(null);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-tree-select-example">
        <GenUXTreeSelect
          label={t('Destination')}
          nodes={options}
          value={destination}
          onChange={setDestination}
          placeholder={t('Choose a destination')}
          help={t('Repeated leaf names stay apart because the whole path is searched.')}
          defaultExpandedKeys={['studio']}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'multiple',
      title: 'Choose several areas',
      description:
        'Multiple mode checks branches. The parent strategy compresses a fully checked branch into one item; the child strategy reports every leaf. An unavailable node cannot be checked.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTreeSelect from '../src/react/GenUXTreeSelect';
import type { GenUXTreeNode } from '../src/react/GenUXTreeData';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-tree-select.css';

const options: readonly GenUXTreeNode[] = [
  {
    key: 'studio',
    label: 'Studio',
    children: [
      { key: 'studio-design', label: 'Design' },
      { key: 'studio-engineering', label: 'Engineering' },
    ],
  },
  {
    key: 'records',
    label: 'Records',
    children: [{ key: 'records-billing', label: 'Billing', disabled: true }],
  },
];

export default function Example({ strategy = 'parent' }: { strategy?: 'parent' | 'child' } = {}) {
  const { t } = useI18n();
  const [areas, setAreas] = useState<readonly string[]>([]);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-tree-select-example">
        <GenUXTreeSelect
          multiple
          label={t('Assigned areas')}
          nodes={options}
          value={areas}
          onChange={setAreas}
          checkedStrategy={strategy}
          placeholder={t('Choose the areas')}
          defaultExpandedKeys={['studio', 'records']}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'validation',
      title: 'Guidance and validation',
      description:
        'Validation is a host rule. An error message implies error status and aria-invalid and links to the field; a disabled field keeps its current value and its explanation readable.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTreeSelect from '../src/react/GenUXTreeSelect';
import type { GenUXTreeNode } from '../src/react/GenUXTreeData';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-tree-select.css';

const options: readonly GenUXTreeNode[] = [
  { key: 'studio', label: 'Studio', children: [{ key: 'studio-design', label: 'Design' }] },
];

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-tree-select-example">
        <GenUXTreeSelect
          label={t('Record group')}
          nodes={options}
          value={null}
          onChange={() => {}}
          error={t('Choose a record group to continue.')}
        />
        <GenUXTreeSelect
          label={t('Locked destination')}
          nodes={options}
          value="studio-design"
          onChange={() => {}}
          disabled
          help={t('Assignment is unavailable in this local example.')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXTreeSelect wraps installed native Ant Design TreeSelect and shares the GenUXTreeData node model with GenUXTree. Native branch navigation and check conduction stay intact; GenUX owns the visible label, the path search and the announced selection.',
  api: [
    {
      property: 'id / label',
      type: 'string / string',
      defaultValue: 'Generated / Required',
      description:
        'Stable field identity and a visible associated label. Guidance, validation and the announced selection share this identity.',
    },
    {
      property: 'nodes',
      type: 'readonly GenUXTreeNode[]',
      defaultValue: 'Required',
      description:
        'The same node model as GenUXTree: stable unique keys, a readable label, optional detail, disabled state and children. Duplicate keys render an explanation instead of a field.',
    },
    {
      property: 'value / onChange',
      type: 'string | null / readonly string[]',
      defaultValue: 'Required',
      description:
        'A controlled key for a single choice, or controlled keys in multiple mode. Clearing reports null or an empty array immediately; browsing a branch reports nothing.',
    },
    {
      property: 'multiple',
      type: 'boolean',
      defaultValue: 'false',
      description:
        'Turns on native check boxes and changes the value shape to an array. The two shapes are separate types, so a caller cannot mix them.',
    },
    {
      property: 'checkedStrategy',
      type: "'parent' | 'child'",
      defaultValue: "'parent'",
      description:
        'A fully checked branch reports its parent key, or every leaf key. Multiple mode only.',
    },
    {
      property: 'searchable',
      type: 'boolean',
      defaultValue: 'true',
      description:
        'Local search over the whole path and the detail line, without case or accent sensitivity. Turn it off to browse only.',
    },
    {
      property: 'placeholder / help / error / status',
      type: 'string / string / string / error | warning',
      defaultValue: 'undefined',
      description:
        'A short example, linked guidance and host validation. An error implies error status, aria-invalid and an announced message; a warning stays editable.',
    },
    {
      property: 'defaultExpandedKeys / disabled',
      type: 'readonly string[] / boolean',
      defaultValue: 'undefined / ConfigProvider value or false',
      description:
        'Initial open branches, and a disabled field that keeps the current value and guidance readable.',
    },
  ],
  nativeApi: [
    {
      property: 'treeCheckable / showCheckedStrategy',
      type: 'boolean / SHOW_PARENT | SHOW_CHILD',
      defaultValue: 'false / SHOW_PARENT',
      description:
        'Native check conduction and summary. GenUX maps its parent/child contract to the installed native constants.',
    },
    {
      property: 'showSearch / filterTreeNode',
      type: 'boolean / (input, node) => boolean',
      defaultValue: 'true / GenUX matcher',
      description:
        'GenUX stores a normalized path on each node and matches against it, so native per-property filtering is not used.',
    },
    {
      property: 'treeNodeLabelProp / maxTagCount',
      type: "string / number | 'responsive'",
      defaultValue: "'title' / 'responsive'",
      description:
        'The closed field shows the node label, and checked items collapse into a counter rather than overflowing the field.',
    },
    {
      property: 'allowClear / virtual / getPopupContainer',
      type: 'boolean | object / boolean / function',
      defaultValue: 'Branded clear action / false / contained',
      description:
        'The clear action keeps its accessible label and GenUX icon. Small local trees render without virtualization, and the popup is contained by the field wrapper.',
    },
  ],
  accessibility: [
    'The visible label names the combobox. Guidance, validation and the announced selection stay associated with the same mounted field.',
    'Native arrow keys move through branches, Right and Left open and close one, Enter chooses and Escape dismisses the popup. Keyboard and pointer selection produce the same value.',
    'Branch rows keep a 48 px touch target and switchers at least 32 px. Checked items expose their own remove action with a readable name.',
    'The selected path is announced politely, so a compressed field label never hides which branch is in use. Reduced motion removes the branch transition only.',
  ],
  notes: [
    'Examples use local data. They assign no team, open no record and make no request.',
    'The node model, path helper and duplicate-key guard come from GenUXTreeData, so Tree and TreeSelect cannot drift apart.',
    'Only this documentation route loads the TreeSelect stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
