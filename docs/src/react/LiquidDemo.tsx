import GenUXLiquid from './GenUXLiquid';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-polar-example">
      <GenUXLiquid
        title={t('Service capacity')}
        description={t('Show how much of a target has been reached.')}
        percent={alt ? 80 : 45}
      />
    </div>
  );
}
export default function LiquidDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Liquid">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Low'],
            ['second', 'High'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="liquid-primary" title={t('Low')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="liquid-alternate" title={t('High')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
