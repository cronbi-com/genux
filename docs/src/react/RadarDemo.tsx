import GenUXRadar from './GenUXRadar';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-polar-example">
      <GenUXRadar
        title={t('Service capacity')}
        description={t('Compare three or more measures on a shared scale.')}
        data={[
          { label: t('North'), value: alt ? 80 : 45 },
          { label: t('South'), value: 30 },
          { label: t('West'), value: 25 },
        ]}
      />
    </div>
  );
}
export default function RadarDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Radar">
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
      <ExamplePreview id="radar-primary" title={t('First period')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="radar-alternate" title={t('Second period')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
