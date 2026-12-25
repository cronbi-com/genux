import { Tree } from 'antd';
import { useId, useState, type Key, type ReactNode } from 'react';
import { duplicateKey, moveNode, nodePath, type GenUXTreeNode } from './GenUXTreeData';
import { useI18n } from './useI18n';

export type { GenUXTreeNode } from './GenUXTreeData';

export type GenUXTreeProps = {
  /** Visible purpose of the tree; it names the group for assistive technology. */
  label: string;
  nodes: readonly GenUXTreeNode[];
  /** Controlled single selection. null clears it; an unknown or unavailable key selects nothing. */
  selectedKey?: string | null;
  onSelect?: (key: string | null) => void;
  /** Controlled checked keys. Supplying onCheck turns the check boxes on. */
  checkedKeys?: readonly string[];
  onCheck?: (keys: readonly string[]) => void;
  /** Parent and child checks move together unless the host needs them independent. */
  checkStrictly?: boolean;
  expandedKeys?: readonly string[];
  defaultExpandedKeys?: readonly string[];
  onExpand?: (keys: readonly string[]) => void;
  /** Dragging is available only with a reorder callback; the host owns the resulting tree. */
  onReorder?: (nodes: readonly GenUXTreeNode[]) => void;
  disabled?: boolean;
  emptyText?: ReactNode;
};

type Item = {
  key: string;
  title: ReactNode;
  disabled?: boolean;
  disableCheckbox?: boolean;
  children?: Item[];
};

/**
 * Native Ant Design Tree with one accessible group name, immediate selection and an explicit
 * reorder contract. Expansion, selection and checking stay three separate pieces of state, so a
 * closed branch never drops the current selection and a check never becomes a selection.
 */
export default function GenUXTree({
  label,
  nodes,
  selectedKey,
  onSelect,
  checkedKeys,
  onCheck,
  checkStrictly = false,
  expandedKeys,
  defaultExpandedKeys,
  onExpand,
  onReorder,
  disabled = false,
  emptyText,
}: GenUXTreeProps) {
  const { t } = useI18n();
  const id = useId();
  // Uncontrolled expansion still has to survive a reorder, so it lives here rather than in rc-tree.
  const [openKeys, setOpenKeys] = useState<readonly string[]>(defaultExpandedKeys ?? []);
  const open = expandedKeys ?? openKeys;
  const repeated = duplicateKey(nodes);

  if (repeated)
    return (
      <div className="genux-tree" role="group" aria-label={label}>
        <p role="status">{t('Every node needs a unique key.')}</p>
      </div>
    );

  const items = (list: readonly GenUXTreeNode[]): Item[] =>
    list.map(node => ({
      key: node.key,
      disabled: node.disabled,
      disableCheckbox: node.disabled,
      title: (
        <span className="genux-tree-node">
          <span>{node.label}</span>
          {node.detail && <span className="genux-tree-detail">{node.detail}</span>}
        </span>
      ),
      ...(node.children ? { children: items(node.children) } : {}),
    }));

  const selected = selectedKey ? nodePath(nodes, selectedKey) : [];

  return (
    <div className="genux-tree" role="group" aria-label={label}>
      {nodes.length ? (
        <>
          <Tree
            blockNode
            disabled={disabled}
            treeData={items(nodes)}
            checkable={!!onCheck}
            checkStrictly={checkStrictly}
            checkedKeys={checkedKeys as Key[] | undefined}
            selectedKeys={selectedKey ? [selectedKey] : []}
            expandedKeys={open as Key[]}
            draggable={onReorder ? { nodeDraggable: node => !node.disabled } : false}
            onExpand={next => {
              const keys = next.map(String);
              if (!expandedKeys) setOpenKeys(keys);
              onExpand?.(keys);
            }}
            onSelect={next => {
              // Native selection toggles; an empty array means the same node was chosen again.
              const key = next.length ? String(next[0]) : null;
              onSelect?.(key);
            }}
            onCheck={next => {
              const keys = Array.isArray(next) ? next : next.checked;
              onCheck?.(keys.map(String));
            }}
            onDrop={info => {
              const dropKey = String(info.node.key);
              const dragKey = String(info.dragNode.key);
              // rc-tree reports an absolute index; its position inside the drop node's parent
              // decides whether the gap is above the node, below it, or inside the node itself.
              const position = String(info.node.pos).split('-');
              const offset = info.dropPosition - Number(position[position.length - 1]);
              const placement = !info.dropToGap ? 'inside' : offset === -1 ? 'before' : 'after';
              const next = moveNode(nodes, dragKey, dropKey, placement);
              if (next !== nodes) onReorder?.(next);
            }}
          />
          <span id={id} role="status" className="genux-tree-status">
            {selected.length ? t('Selected: {path}', { path: selected.join(' / ') }) : ''}
          </span>
        </>
      ) : (
        (emptyText ?? t('No items yet'))
      )}
    </div>
  );
}
