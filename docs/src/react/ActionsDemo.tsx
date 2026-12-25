import { useState } from 'react';
import GenUXActions from './GenUXActions';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  const [message, setMessage] = useState('');
  const [version, setVersion] = useState(1);
  const reply = t('Draft') + ' ' + version;
  async function act(key: string) {
    if (key === 'retry') {
      setVersion(v => v + 1);
      setMessage('');
    } else if (key === 'like') setMessage(t('Liked'));
    else
      try {
        await navigator.clipboard.writeText(reply);
        setMessage(t('Copied'));
      } catch {
        setMessage(t('Copy unavailable'));
      }
  }
  return (
    <div className="genux-reply-example">
      <p>{reply}</p>
      <GenUXActions
        items={[
          { key: 'copy', label: t('Copy') },
          ...(alt
            ? [
                { key: 'retry', label: t('Retry') },
                { key: 'like', label: t('Like') },
              ]
            : []),
        ]}
        onAction={key => void act(key)}
      />
      <span role="status">{message}</span>
    </div>
  );
}
export default function ActionsDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Actions">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Compact'],
            ['second', 'Full'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="actions-primary" title={t('Compact')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="actions-alternate" title={t('Full')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
