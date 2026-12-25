import GenUXResult from './GenUXResult';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-status-example">
      <GenUXResult
        status={alt ? 'error' : 'success'}
        title={alt ? t('Import failed') : t('Import complete')}
        subTitle={alt ? t('Check the file format') : t('All records are available')}
      />
    </div>
  );
}
export default function ResultDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Result">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Success'],
            ['second', 'Error'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="result-primary" title={t('Success')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="result-alternate" title={t('Error')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
