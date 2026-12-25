import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXXProvider from './GenUXXProvider';
import GenUXFolder, { type GenUXFolderNode } from './GenUXFolder';
import { useI18n } from './useI18n';

export default function FolderDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [open, setOpen] = useState<readonly string[] | null>(null);
  const [opened, setOpened] = useState<string>();
  const [start, setStart] = useState<'collapsed' | 'expanded'>('expanded');
  const tree: readonly GenUXFolderNode[] = [
    {
      path: 'src',
      label: 'src',
      children: [
        { path: 'index.ts', label: 'index.ts', content: "export * from './collection';\n" },
        {
          path: 'collection.ts',
          label: 'collection.ts',
          content: 'export const sections = ["overview", "reviews"];\n',
        },
      ],
    },
    {
      path: 'docs',
      label: 'docs',
      children: [{ path: 'README.md', label: 'README.md', content: '# Collection\n' }],
    },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <GenUXXProvider>
        <ExampleSettings title="Folder">
          <ExampleChoice
            label="Opening state"
            value={start}
            onChange={setStart}
            options={[
              ['expanded', 'Start with the folders open'],
              ['collapsed', 'Start with the folders closed'],
            ]}
          />
        </ExampleSettings>
        <ExamplePreview id="folder-browse" title={t('Browse files beside a preview')}>
          <div className="genux-folder-example">
            <GenUXFolder
              label={t('Collection files')}
              nodes={tree}
              selectedPath={open}
              onSelect={file => {
                setOpen(file.path);
                setOpened(file.label);
              }}
              defaultExpandedPaths={start === 'expanded' ? ['src', 'docs'] : undefined}
            />
            <p>
              {opened
                ? t('Last opened file: {file}', { file: opened })
                : t('No file opened yet in this local example.')}
            </p>
          </div>
        </ExamplePreview>
        <ExamplePreview id="folder-empty" title={t('An empty folder')}>
          <div className="genux-folder-example">
            <GenUXFolder
              label={t('Archived files')}
              nodes={[]}
              emptyText={t('This archive holds no file yet.')}
            />
          </div>
        </ExamplePreview>
      </GenUXXProvider>
    </GenUXProvider>
  );
}
