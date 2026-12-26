import GenUXApp, { useGenUXApp } from './GenUXApp';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function ServiceButton({ modal }: { modal: boolean }) {
  const { t } = useI18n();
  const api = useGenUXApp();
  return (
    <GenUXButton
      text={t('Show result')}
      onClick={() => {
        if (modal) api.modal.info({ title: t('Import complete') });
        else void api.message.success(t('Import complete'));
      }}
    />
  );
}
function Sample({ alt }: { alt: boolean }) {
  return (
    <div className="genux-status-example">
      <GenUXApp>
        <ServiceButton modal={alt} />
      </GenUXApp>
    </div>
  );
}
export default function AppDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="App">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Message'],
            ['second', 'Modal'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="app-primary" title={t('Message')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="app-alternate" title={t('Modal')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
