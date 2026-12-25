import GenUXFileCard from './GenUXFileCard';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  return (
    <div className="genux-reply-example">
      <GenUXFileCard name={alt ? 'report.xlsx' : 'report.pdf'} byte={24576} />
    </div>
  );
}
export default function FileCardDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="FileCard">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Document'],
            ['second', 'Spreadsheet'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="file-card-primary" title={t('Document')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="file-card-alternate" title={t('Spreadsheet')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
