import GenUXCodeHighlighter from './GenUXCodeHighlighter';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  return (
    <div className="genux-reply-example">
      <GenUXCodeHighlighter lang={alt ? 'json' : 'javascript'}>
        {alt ? '{"total": 42}' : 'const total = 42;'}
      </GenUXCodeHighlighter>
    </div>
  );
}
export default function CodeHighlighterDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="CodeHighlighter">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'JavaScript'],
            ['second', 'JSON'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="code-highlighter-primary" title={t('JavaScript')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="code-highlighter-alternate" title={t('JSON')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
