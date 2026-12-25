import GenUXHeatmap from './GenUXHeatmap';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-polar-example">
      <GenUXHeatmap
        title={t('Service capacity')}
        description={t('Compare values at row and column intersections.')}
        columns={[t('Morning'), t('Evening')]}
        rows={[
          { label: t('North'), values: alt ? [80, 45] : [40, 75] },
          { label: t('South'), values: [50, 30] },
        ]}
      />
    </div>
  );
}
export default function HeatmapDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Heatmap">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'First period'],
            ['second', 'Second period'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="heatmap-primary" title={t('First period')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="heatmap-alternate" title={t('Second period')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
