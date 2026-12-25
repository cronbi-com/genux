import GenUXSpin from './GenUXSpin';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-status-example">
      <GenUXSpin size={alt ? 'large' : 'small'} label={t('Loading records')} />
    </div>
  );
}
export default function SpinDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Spin">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Small'],
            ['second', 'Large'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="spin-primary" title={t('Small')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="spin-alternate" title={t('Large')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
