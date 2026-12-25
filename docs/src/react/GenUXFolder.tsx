import { Folder } from '@ant-design/x';
import { useId, type ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXFolderNode = {
  /** Name of this segment; the full path is the trail of segments to it. */
  path: string;
  label: string;
  /** File text shown in the preview. A node without children and without content is an empty file. */
  content?: string;
  children?: readonly GenUXFolderNode[];
};

export type GenUXFolderProps = {
  /** Visible purpose of the browser; it names the group. */
  label: string;
  nodes: readonly GenUXFolderNode[];
  /** Controlled path of the open file, as its trail of segments. */
  selectedPath?: readonly string[] | null;
  onSelect?: (file: { path: readonly string[]; label: string; content?: string }) => void;
  expandedPaths?: readonly string[];
  defaultExpandedPaths?: readonly string[];
  onExpand?: (paths: readonly string[]) => void;
  emptyText?: ReactNode;
};

type TreeNode = {
  title: string;
  path: string;
  content?: string;
  contextMenu: false;
  children?: TreeNode[];
};

/**
 * Ant Design X Folder for browsing a file tree beside a preview. The selected file is the only
 * value the host owns, and the pointer-only context menu stays off: every action a person can take
 * here is reachable from the keyboard.
 */
export default function GenUXFolder({
  label,
  nodes,
  selectedPath,
  onSelect,
  expandedPaths,
  defaultExpandedPaths,
  onExpand,
  emptyText,
}: GenUXFolderProps) {
  const { t } = useI18n();
  const id = useId();

  const items = (list: readonly GenUXFolderNode[]): TreeNode[] =>
    list.map(node => ({
      title: node.label,
      path: node.path,
      // Right-click is the only way into the native menu, so every node refuses it.
      contextMenu: false,
      ...(node.content === undefined ? {} : { content: node.content }),
      ...(node.children ? { children: items(node.children) } : {}),
    }));

  const selected = selectedPath?.length ? [...selectedPath] : undefined;

  return (
    <div className="genux-folder" role="group" aria-label={label} aria-describedby={id}>
      {nodes.length ? (
        <Folder
          treeData={items(nodes)}
          selectedFile={selected}
          onSelectedFileChange={file =>
            onSelect?.({
              path: file.path,
              label: typeof file.title === 'string' ? file.title : (file.path.at(-1) ?? ''),
              content: file.content,
            })
          }
          expandedPaths={expandedPaths ? [...expandedPaths] : undefined}
          defaultExpandedPaths={defaultExpandedPaths ? [...defaultExpandedPaths] : undefined}
          onExpandedPathsChange={paths => onExpand?.(paths)}
          emptyRender={() => <p role="status">{emptyText ?? t('This folder is empty')}</p>}
          classNames={{ root: 'genux-folder-control' }}
        />
      ) : (
        (emptyText ?? t('This folder is empty'))
      )}
      <p id={id} role="status" aria-live="polite" aria-atomic="true">
        {selected?.length
          ? t('Open file: {path}', { path: selected.join(' / ') })
          : t('No file open. Choose one from the tree.')}
      </p>
    </div>
  );
}
