import type { ComponentDoc } from './catalog';
export const treeComponent: ComponentDoc = {
  slug: 'tree',
  title: 'Tree',
  summary:
    'Browse a hierarchy, keep one selection recognizable and reorder branches without losing the open state.',
  antdComponent: 'Tree',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/tree/',
  whenToUse: [
    'For a structure people open and close, such as workspace sections, folders or record groups.',
    'Use check boxes when several branches may be chosen at once; use TreeSelect when the choice belongs in a field.',
    'Keep expansion, selection and checking separate so closing a branch never changes what is selected.',
  ],
  examples: [
    {
      id: 'browse',
      title: 'Browse a branch',
      description:
        'The caller owns the selection and the open branches. An unavailable node never becomes the selection, and the selected path stays readable beside the tree.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTree from '../src/react/GenUXTree';
import { branchKeys, nodePath, type GenUXTreeNode } from '../src/react/GenUXTreeData';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-tree.css';

const library: readonly GenUXTreeNode[] = [
  {
    key: 'studio',
    label: 'Studio',
    children: [
      { key: 'design', label: 'Design', detail: 'Design system reviews' },
      { key: 'engineering', label: 'Engineering', detail: 'Release quality' },
      { key: 'billing', label: 'Billing', detail: 'Unavailable in this sample', disabled: true },
    ],
  },
];

export default function Example() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<string | null>('design');
  const [expanded, setExpanded] = useState<readonly string[]>(['studio']);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-tree-example">
        <GenUXTree
          label={t('Workspace sections')}
          nodes={library}
          selectedKey={selected}
          onSelect={setSelected}
          expandedKeys={expanded}
          onExpand={setExpanded}
        />
        <p>
          {selected
            ? t('Selected: {path}', { path: nodePath(library, selected).join(' / ') })
            : t('Nothing selected')}
        </p>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'check',
      title: 'Check a group',
      description:
        'Supplying onCheck turns the check boxes on. Parent and child checks move together by default; checkStrictly keeps them independent.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTree from '../src/react/GenUXTree';
import type { GenUXTreeNode } from '../src/react/GenUXTreeData';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-tree.css';

const checklist: readonly GenUXTreeNode[] = [
  {
    key: 'channels',
    label: 'Notification channels',
    children: [
      { key: 'email', label: 'Email' },
      { key: 'sms', label: 'SMS' },
      { key: 'phone', label: 'Phone', detail: 'Not available yet', disabled: true },
    ],
  },
];

export default function Example({ strict = false }: { strict?: boolean } = {}) {
  const { t } = useI18n();
  const [checked, setChecked] = useState<readonly string[]>(['email']);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-tree-example">
        <GenUXTree
          label={t('Notification channels')}
          nodes={checklist}
          checkedKeys={checked}
          onCheck={setChecked}
          checkStrictly={strict}
          defaultExpandedKeys={['channels']}
        />
        <p>{t('Checked: {count}', { count: checked.length })}</p>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'reorder',
      title: 'Reorder by dragging',
      description:
        'Dragging is available only with onReorder. moveNode returns a new tree; a move into a node’s own branch or onto an unavailable node returns the same tree, so a refused drag never loses data.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTree from '../src/react/GenUXTree';
import GenUXButton from '../src/react/GenUXButton';
import type { GenUXTreeNode } from '../src/react/GenUXTreeData';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-tree.css';

const library: readonly GenUXTreeNode[] = [
  { key: 'studio', label: 'Studio', children: [{ key: 'design', label: 'Design' }] },
  { key: 'records', label: 'Records', children: [{ key: 'active', label: 'Active records' }] },
];

export default function Example() {
  const { t } = useI18n();
  const [order, setOrder] = useState<readonly GenUXTreeNode[]>(library);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-tree-example">
        <GenUXTree
          label={t('Sections you can reorder')}
          nodes={order}
          onReorder={setOrder}
          defaultExpandedKeys={['studio', 'records']}
        />
        <GenUXButton
          size="sm"
          fill="outline"
          text={t('Restore the original order')}
          onClick={() => setOrder(library)}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXTree wraps installed native Ant Design Tree. Native expansion, keyboard navigation and check conduction stay intact; GenUX adds the accessible group name, the serializable node model and a pure reorder helper.',
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Names the whole tree. An icon or a heading alone is not an accessible name.',
    },
    {
      property: 'nodes',
      type: 'readonly GenUXTreeNode[]',
      defaultValue: 'Required',
      description:
        'Stable keys unique across the whole tree, a readable label, optional detail line, disabled state and children. Duplicate keys render an explanation instead of a tree.',
    },
    {
      property: 'selectedKey / onSelect',
      type: 'string | null / (key: string | null) => void',
      defaultValue: 'undefined',
      description:
        'Controlled single selection, updated immediately. Choosing the selected node again reports null; a disabled node is never reported.',
    },
    {
      property: 'checkedKeys / onCheck',
      type: 'readonly string[] / (keys: readonly string[]) => void',
      defaultValue: 'undefined',
      description:
        'Supplying onCheck turns the check boxes on. Only fully checked keys are reported; a check never becomes a selection.',
    },
    {
      property: 'checkStrictly',
      type: 'boolean',
      defaultValue: 'false',
      description:
        'Parent and child checks move together by default. true keeps every node independent.',
    },
    {
      property: 'expandedKeys / defaultExpandedKeys / onExpand',
      type: 'readonly string[] / readonly string[] / (keys: readonly string[]) => void',
      defaultValue: 'undefined / [] / undefined',
      description:
        'Controlled or initial open branches. Uncontrolled expansion survives a reorder; closing a branch keeps the current selection and checks.',
    },
    {
      property: 'onReorder',
      type: '(nodes: readonly GenUXTreeNode[]) => void',
      defaultValue: 'undefined',
      description:
        'Enables dragging and receives a new tree. Unavailable nodes cannot be dragged or used as a target.',
    },
    {
      property: 'disabled / emptyText',
      type: 'boolean / ReactNode',
      defaultValue: 'false / localized text',
      description:
        'Disables the whole tree while keeping it readable, and replaces the empty presentation.',
    },
  ],
  nativeApi: [
    {
      property: 'treeData',
      type: 'DataNode[]',
      defaultValue: 'Mapped from nodes',
      description:
        'Native key, title, disabled and children data. GenUX maps serializable node data to native titles.',
    },
    {
      property: 'checkable / checkStrictly',
      type: 'boolean / boolean',
      defaultValue: 'false / false',
      description:
        'Native check boxes and conduction. onCheck returns keys, or an object when checkStrictly is on; GenUX reports the checked keys either way.',
    },
    {
      property: 'draggable / onDrop',
      type: 'boolean | DraggableConfig / (info) => void',
      defaultValue: 'false',
      description:
        'Native dragging reports an absolute drop index. GenUX converts it to before, after or inside before moving anything.',
    },
    {
      property: 'blockNode / selectedKeys / expandedKeys',
      type: 'boolean / Key[] / Key[]',
      defaultValue: 'true / [] / []',
      description:
        'Full-width rows and native controlled selection and expansion. The three pieces of state never overwrite one another.',
    },
  ],
  accessibility: [
    'The group name describes the tree; native Tree keeps role tree, treeitem, levels and expanded state.',
    'Arrow keys move through visible nodes, Right and Left open and close a branch, and Enter selects the focused node. Keyboard selection and pointer selection produce the same result.',
    'Rows keep a 48 px touch target and switchers at least 32 px. The selected node is marked by weight and native selection, not by colour alone.',
    'A long label scrolls inside the tree box; the page never scrolls horizontally. Reduced motion removes the branch transition without delaying the semantic change.',
  ],
  notes: [
    'Examples use local data. They open no folder, move no record and make no request; a reorder lives only in the host state.',
    'GenUXTreeData is framework free: treeKeys, branchKeys, findNode, nodePath, duplicateKey and moveNode run without React, so a host can reorder or search before any renderer mounts.',
    'Only this documentation route loads the Tree stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
