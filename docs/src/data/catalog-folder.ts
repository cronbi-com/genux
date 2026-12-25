import type { ComponentDoc } from './catalog';
export const folderComponent: ComponentDoc = {
  slug: 'folder',
  title: 'Folder',
  summary:
    'Browse a file tree beside a preview. The open file is the only value the host owns, and every action here is reachable from the keyboard.',
  antdComponent: 'Folder (Ant Design X)',
  category: 'AI conversation',
  sourceUrl: 'https://x.ant.design/components/folder',
  whenToUse: [
    'When an answer refers to files and the person needs to open one without leaving the conversation.',
    'When a preview beside the tree saves a round trip, such as reading one short file.',
    'Use Tree for a structure that is not files, and a data table when the files need columns.',
  ],
  examples: [
    {
      id: 'browse',
      title: 'Browse files beside a preview',
      description:
        'Choosing a file reports its full path, name and content. Opening and closing a folder changes nothing else, exactly as in Tree.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import GenUXFolder, { type GenUXFolderNode } from '../src/react/GenUXFolder';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-folder.css';

const tree: readonly GenUXFolderNode[] = [
  {
    path: 'src',
    label: 'src',
    children: [
      { path: 'index.ts', label: 'index.ts', content: "export * from './collection';" },
    ],
  },
  {
    path: 'docs',
    label: 'docs',
    children: [{ path: 'README.md', label: 'README.md', content: '# Collection' }],
  },
];

export default function Example() {
  const { t } = useI18n();
  const [open, setOpen] = useState<readonly string[] | null>(null);
  const [opened, setOpened] = useState<string>();

  return (
    <GenUXProvider appearance="docs">
      <GenUXXProvider>
        <div className="genux-folder-example">
          <GenUXFolder
            label={t('Collection files')}
            nodes={tree}
            selectedPath={open}
            onSelect={(file) => {
              setOpen(file.path);
              setOpened(file.label);
            }}
            defaultExpandedPaths={['src', 'docs']}
          />
          <p>
            {opened
              ? t('Last opened file: {file}', { file: opened })
              : t('No file opened yet in this local example.')}
          </p>
        </div>
      </GenUXXProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'empty',
      title: 'An empty folder',
      description:
        'An empty tree explains itself instead of showing a blank pane, and the status still reports that no file is open.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import GenUXFolder from '../src/react/GenUXFolder';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-folder.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXXProvider>
        <div className="genux-folder-example">
          <GenUXFolder
            label={t('Archived files')}
            nodes={[]}
            emptyText={t('This archive holds no file yet.')}
          />
        </div>
      </GenUXXProvider>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXFolder wraps Ant Design X Folder. Native tree navigation, the preview pane and path expansion stay intact; GenUX owns the group name, the serializable node model and the announced open file.',
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Names the whole browser, so the tree and its preview are read in context.',
    },
    {
      property: 'nodes',
      type: 'readonly GenUXFolderNode[]',
      defaultValue: 'Required',
      description:
        'Each node carries a path segment, a readable label, optional file content and optional children. The full path is the trail of segments, so repeated file names stay apart.',
    },
    {
      property: 'selectedPath / onSelect',
      type: 'readonly string[] | null / (file) => void',
      defaultValue: 'undefined',
      description:
        'The controlled open file as its trail of segments. onSelect reports the path, the label and the content; nothing else is inferred.',
    },
    {
      property: 'expandedPaths / defaultExpandedPaths / onExpand',
      type: 'readonly string[] / readonly string[] / (paths) => void',
      defaultValue: 'undefined',
      description:
        'Controlled or initial open folders. Closing a folder never changes which file is open.',
    },
    {
      property: 'emptyText',
      type: 'ReactNode',
      defaultValue: 'Localized text',
      description:
        'Replaces the empty presentation. An empty tree says so rather than leaving a blank pane.',
    },
  ],
  nativeApi: [
    {
      property: 'treeData',
      type: 'FolderTreeData[]',
      defaultValue: 'Mapped from nodes',
      description:
        'Native path, title, content and children data. GenUX maps serializable node data to native titles.',
    },
    {
      property: 'selectedFile / onSelectedFileChange',
      type: 'string[] / (file) => void',
      defaultValue: 'Controlled by GenUX',
      description:
        'Native open file as a path array. GenUX normalizes the reported title to a string before passing it on.',
    },
    {
      property: 'contextMenu',
      type: 'MenuProps items | false',
      defaultValue: 'false (GenUX)',
      description:
        'The native menu opens on right-click only, which has no keyboard equivalent, so GenUX keeps it off rather than offering an action a keyboard cannot reach.',
    },
    {
      property: 'emptyRender / fileContentService',
      type: 'ReactNode | function / FileContentService',
      defaultValue: 'Status text / unused',
      description:
        'The empty state is a status message. File content comes from the supplied nodes, so no loader is invoked and nothing is fetched.',
    },
  ],
  accessibility: [
    'The browser is one named group; the native tree keeps role tree, treeitem, levels and expanded state.',
    'Arrow keys move through the files, Right and Left open and close a folder, and Enter opens the focused file.',
    'Rows keep a 48 px touch target, and the preview scrolls inside its own pane so the page never scrolls sideways.',
    'The open file is announced by its full path, so two files with the same name are never confused.',
  ],
  notes: [
    'Examples use local file text. Nothing is read from disk, uploaded or fetched.',
    'The right-click context menu is deliberately off. A pointer-only action would not meet the project keyboard rule.',
    'Only this documentation route loads the Folder stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
