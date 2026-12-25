import GenUXProgress from './GenUXProgress';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-status-example">
      <GenUXProgress type={alt ? 'circle' : 'line'} label={t('Import progress')} percent={64} />
      <GenUXProgress label={t('Completed steps')} steps={5} percent={60} />
    </div>
  );
}
export default function ProgressDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Progress">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Line'],
            ['second', 'Circle'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="progress-primary" title={t('Line')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="progress-alternate" title={t('Circle')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
