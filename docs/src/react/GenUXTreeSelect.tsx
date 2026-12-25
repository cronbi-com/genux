import { ConfigProvider, TreeSelect } from 'antd';
import { useId, useState } from 'react';
import GenUXClearIcon from './GenUXClearIcon';
import { duplicateKey, nodePath, type GenUXTreeNode } from './GenUXTreeData';
import { normalizeSearch } from '../i18n';
import { useI18n } from './useI18n';

export type { GenUXTreeNode } from './GenUXTreeData';

type SharedProps = {
  id?: string;
  /** Visible label associated with the field; a placeholder is never the only name. */
  label: string;
  nodes: readonly GenUXTreeNode[];
  placeholder?: string;
  help?: string;
  error?: string;
  status?: 'error' | 'warning';
  disabled?: boolean;
  /** Local search across the whole path, accent insensitive. */
  searchable?: boolean;
  /** Which keys a fully checked branch reports in multiple mode. */
  checkedStrategy?: 'parent' | 'child';
  defaultExpandedKeys?: readonly string[];
};

export type GenUXTreeSelectProps = SharedProps &
  (
    | { multiple?: false; value: string | null; onChange: (value: string | null) => void }
    | { multiple: true; value: readonly string[]; onChange: (value: readonly string[]) => void }
  );

type Item = {
  value: string;
  title: string;
  searchText: string;
  disabled?: boolean;
  checkable?: boolean;
  children?: Item[];
};

/**
 * Native Ant Design TreeSelect for a single or a multiple choice taken from a hierarchy. The field
 * keeps its visible label, guidance and validation; opening, closing and keyboard selection follow
 * the same contract as GenUXTree, so a browsed branch never commits a value on its own.
 */
export default function GenUXTreeSelect(props: GenUXTreeSelectProps) {
  const {
    id: suppliedId,
    label,
    nodes,
    placeholder,
    help,
    error,
    status,
    disabled,
    searchable = true,
    checkedStrategy = 'parent',
    defaultExpandedKeys,
  } = props;
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const { t } = useI18n();
  const { componentDisabled } = ConfigProvider.useConfig();
  const blocked = disabled ?? componentDisabled ?? false;
  const [open, setOpen] = useState(false);
  const repeated = duplicateKey(nodes);

  const items = (list: readonly GenUXTreeNode[], trail: readonly string[]): Item[] =>
    list.map(node => {
      const path = [...trail, node.label];
      return {
        value: node.key,
        title: node.label,
        // Searching the whole path keeps repeated leaf names apart.
        searchText: normalizeSearch([...path, node.detail ?? ''].join(' ')),
        disabled: node.disabled,
        checkable: !node.disabled,
        ...(node.children ? { children: items(node.children, path) } : {}),
      };
    });

  const describedBy =
    [help && `${id}-help`, error && `${id}-error`, `${id}-selection`].filter(Boolean).join(' ') ||
    undefined;

  const selection = props.multiple
    ? props.value.map(key => nodePath(nodes, key).join(' / ')).filter(Boolean)
    : props.value
      ? [nodePath(nodes, props.value).join(' / ')].filter(Boolean)
      : [];

  if (repeated)
    return (
      <div className="genux-tree-select">
        <label htmlFor={id}>{label}</label>
        <p role="status">{t('Every node needs a unique key.')}</p>
      </div>
    );

  return (
    <div className="genux-tree-select">
      <label htmlFor={id}>{label}</label>
      <TreeSelect<string | string[]>
        id={id}
        value={props.multiple ? [...props.value] : (props.value ?? undefined)}
        onChange={next => {
          if (props.multiple) props.onChange((next as string[]) ?? []);
          else props.onChange((next as string | undefined) ?? null);
        }}
        treeData={items(nodes, [])}
        multiple={props.multiple}
        treeCheckable={props.multiple}
        showCheckedStrategy={
          checkedStrategy === 'child' ? TreeSelect.SHOW_CHILD : TreeSelect.SHOW_PARENT
        }
        treeDefaultExpandedKeys={defaultExpandedKeys ? [...defaultExpandedKeys] : undefined}
        disabled={blocked}
        status={error ? 'error' : status}
        placeholder={placeholder}
        aria-invalid={!!error || status === 'error' || undefined}
        aria-describedby={describedBy}
        allowClear={{ clearIcon: <GenUXClearIcon />, label: t('Clear value') }}
        // GenUX stores a normalized path on every node, so search matches that text.
        showSearch={
          searchable && {
            treeNodeFilterProp: 'searchText',
            filterTreeNode: (input: string, node: unknown) =>
              String((node as Item).searchText).includes(normalizeSearch(input)),
          }
        }
        treeNodeLabelProp="title"
        virtual={false}
        popupMatchSelectWidth
        listHeight={320}
        maxTagCount="responsive"
        onOpenChange={setOpen}
        classNames={{ root: 'genux-tree-select-control', popup: { root: 'genux-select-popup' } }}
        getPopupContainer={(node: HTMLElement) =>
          node.closest<HTMLElement>('.genux-tree-select') ?? document.body
        }
        notFoundContent={<p role="status">{t('No node matches your search.')}</p>}
      />
      {help && <p id={`${id}-help`}>{help}</p>}
      {error && (
        <p id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
      <p id={`${id}-selection`} role="status" aria-live="polite" aria-atomic="true">
        {blocked
          ? t('This choice is unavailable. The current value stays visible.')
          : selection.length
            ? t('Selected: {path}', { path: selection.join(', ') })
            : open
              ? t('Browse the branches; a value is committed only when you choose a node.')
              : t('Nothing selected')}
      </p>
    </div>
  );
}
