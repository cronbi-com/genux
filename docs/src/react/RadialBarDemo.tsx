import GenUXRadialBar from './GenUXRadialBar';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-polar-example">
      <GenUXRadialBar
        title={t('Service capacity')}
        description={t('Compare amounts as concentric arcs from outside to inside.')}
        data={[
          { label: t('North'), value: alt ? 80 : 45 },
          { label: t('South'), value: 30 },
          { label: t('West'), value: 25 },
        ]}
      />
    </div>
  );
}
export default function RadialBarDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="RadialBar">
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
      <ExamplePreview id="radial-bar-primary" title={t('First period')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="radial-bar-alternate" title={t('Second period')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
