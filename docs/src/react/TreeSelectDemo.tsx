import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXTreeSelect from './GenUXTreeSelect';
import type { GenUXTreeNode } from './GenUXTreeData';
import { useI18n } from './useI18n';

export default function TreeSelectDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [destination, setDestination] = useState<string | null>(null);
  const [areas, setAreas] = useState<readonly string[]>([]);
  const [strategy, setStrategy] = useState<'parent' | 'child'>('parent');
  const [search, setSearch] = useState<'on' | 'off'>('on');
  const options: readonly GenUXTreeNode[] = [
    {
      key: 'studio',
      label: t('Studio'),
      children: [
        { key: 'studio-design', label: t('Design'), detail: t('Design system reviews') },
        { key: 'studio-engineering', label: t('Engineering'), detail: t('Release quality') },
      ],
    },
    {
      key: 'records',
      label: t('Records'),
      children: [
        { key: 'records-design', label: t('Design'), detail: t('Archived design records') },
        {
          key: 'records-billing',
          label: t('Billing'),
          detail: t('Not available yet'),
          disabled: true,
        },
      ],
    },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="TreeSelect">
        <ExampleChoice
          label="Checked branches report"
          value={strategy}
          onChange={setStrategy}
          options={[
            ['parent', 'The parent branch'],
            ['child', 'Every leaf'],
          ]}
        />
        <ExampleChoice
          label="Search"
          value={search}
          onChange={setSearch}
          options={[
            ['on', 'Search the whole path'],
            ['off', 'Browse without search'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="tree-select-single" title={t('Choose one destination')}>
        <div className="genux-tree-select-example">
          <GenUXTreeSelect
            label={t('Destination')}
            nodes={options}
            value={destination}
            onChange={setDestination}
            searchable={search === 'on'}
            placeholder={t('Choose a destination')}
            help={t('Repeated leaf names stay apart because the whole path is searched.')}
            defaultExpandedKeys={['studio']}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="tree-select-multiple" title={t('Choose several areas')}>
        <div className="genux-tree-select-example">
          <GenUXTreeSelect
            multiple
            label={t('Assigned areas')}
            nodes={options}
            value={areas}
            onChange={setAreas}
            checkedStrategy={strategy}
            searchable={search === 'on'}
            placeholder={t('Choose the areas')}
            defaultExpandedKeys={['studio', 'records']}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="tree-select-validation" title={t('Guidance and validation')}>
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
      </ExamplePreview>
    </GenUXProvider>
  );
}
