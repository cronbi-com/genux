import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXTreemap from './GenUXTreemap';
import type { GenUXChartNode } from './ChartNest';
import { useI18n } from './useI18n';

export default function TreemapDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [depth, setDepth] = useState<'nested' | 'flat'>('nested');
  const nested: readonly GenUXChartNode[] = [
    {
      id: 'studio',
      label: t('Studio'),
      children: [
        { id: 'design', label: t('Design'), value: 420 },
        { id: 'engineering', label: t('Engineering'), value: 680 },
      ],
    },
    {
      id: 'records',
      label: t('Records'),
      children: [
        { id: 'active', label: t('Active records'), value: 310 },
        { id: 'archived', label: t('Archived records'), value: 190 },
      ],
    },
    { id: 'content', label: t('Content'), value: 240 },
  ];
  const flat: readonly GenUXChartNode[] = [
    { id: 'design', label: t('Design'), value: 420 },
    { id: 'engineering', label: t('Engineering'), value: 680 },
    { id: 'content', label: t('Content'), value: 240 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Treemap">
        <ExampleChoice
          label="Levels"
          value={depth}
          onChange={setDepth}
          options={[
            ['nested', 'Two levels'],
            ['flat', 'One level'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="treemap-records" title={t('Shares as areas')}>
        <div className="genux-nest-example">
          <GenUXTreemap
            title={t('Records by area')}
            description={t('An amount becomes an area, never a length.')}
            nodes={depth === 'nested' ? nested : flat}
            valueLabel={t('Records')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
