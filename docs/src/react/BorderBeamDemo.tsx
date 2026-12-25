import GenUXBorderBeam from './GenUXBorderBeam';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-status-example">
      <GenUXBorderBeam count={alt ? 2 : 1}>
        <span className="genux-beam-content">{t('Import complete')}</span>
      </GenUXBorderBeam>
    </div>
  );
}
export default function BorderBeamDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="BorderBeam">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Single'],
            ['second', 'Double'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="border-beam-primary" title={t('Single')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="border-beam-alternate" title={t('Double')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
