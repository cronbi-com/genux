import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXButton from './GenUXButton';
import GenUXTree from './GenUXTree';
import { branchKeys, nodePath, type GenUXTreeNode } from './GenUXTreeData';
import { useI18n } from './useI18n';

export default function TreeDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<string | null>('design');
  const [checked, setChecked] = useState<readonly string[]>(['email']);
  const [strict, setStrict] = useState<'together' | 'independent'>('together');
  const [expanded, setExpanded] = useState<readonly string[]>(['studio']);
  const library: readonly GenUXTreeNode[] = [
    {
      key: 'studio',
      label: t('Studio'),
      children: [
        { key: 'design', label: t('Design'), detail: t('Design system reviews') },
        { key: 'engineering', label: t('Engineering'), detail: t('Release quality') },
        {
          key: 'billing',
          label: t('Billing'),
          detail: t('Unavailable in this sample'),
          disabled: true,
        },
      ],
    },
    {
      key: 'records',
      label: t('Records'),
      children: [
        { key: 'active', label: t('Active records') },
        { key: 'archived', label: t('Archived records') },
      ],
    },
  ];
  const checklist: readonly GenUXTreeNode[] = [
    {
      key: 'channels',
      label: t('Notification channels'),
      children: [
        { key: 'email', label: t('Email') },
        { key: 'sms', label: t('SMS') },
        { key: 'phone', label: t('Phone'), detail: t('Not available yet'), disabled: true },
      ],
    },
  ];
  const [order, setOrder] = useState<readonly GenUXTreeNode[] | null>(null);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Tree">
        <ExampleChoice
          label="Parent and child checks"
          value={strict}
          onChange={setStrict}
          options={[
            ['together', 'Move together'],
            ['independent', 'Stay independent'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="tree-browse" title={t('Browse a branch')}>
        <div className="genux-tree-example">
          <GenUXTree
            label={t('Workspace sections')}
            nodes={library}
            selectedKey={selected}
            onSelect={setSelected}
            expandedKeys={expanded}
            onExpand={setExpanded}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t('Expand every branch')}
            onClick={() => setExpanded(branchKeys(library))}
          />
          <p>
            {selected
              ? t('Selected: {path}', { path: nodePath(library, selected).join(' / ') })
              : t('Nothing selected')}
          </p>
        </div>
      </ExamplePreview>
      <ExamplePreview id="tree-check" title={t('Check a group')}>
        <div className="genux-tree-example">
          <GenUXTree
            label={t('Notification channels')}
            nodes={checklist}
            checkedKeys={checked}
            onCheck={setChecked}
            checkStrictly={strict === 'independent'}
            defaultExpandedKeys={['channels']}
          />
          <p>{t('Checked: {count}', { count: checked.length })}</p>
        </div>
      </ExamplePreview>
      <ExamplePreview id="tree-reorder" title={t('Reorder by dragging')}>
        <div className="genux-tree-example">
          <GenUXTree
            label={t('Sections you can reorder')}
            nodes={order ?? library}
            onReorder={setOrder}
            defaultExpandedKeys={['studio', 'records']}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t('Restore the original order')}
            onClick={() => setOrder(null)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
