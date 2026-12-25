import { useEffect, useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXXProvider from './GenUXXProvider';
import GenUXSender from './GenUXSender';
import { useI18n } from './useI18n';

export default function SenderDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<readonly string[]>([]);
  const [sending, setSending] = useState(false);
  const [submitOn, setSubmitOn] = useState<'enter' | 'shiftEnter'>('enter');
  const [rows, setRows] = useState<6 | 3 | 10>(6);
  useEffect(() => {
    if (!sending) return;
    const handle = setTimeout(() => {
      setSending(false);
      setSent(list => [...list, draft.trim()]);
      setDraft('');
    }, 900);
    return () => clearTimeout(handle);
  }, [sending, draft]);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <GenUXXProvider>
        <ExampleSettings title="Sender">
          <ExampleChoice
            label="Sending key"
            value={submitOn}
            onChange={setSubmitOn}
            options={[
              ['enter', 'Enter sends'],
              ['shiftEnter', 'Shift and Enter send'],
            ]}
          />
          <ExampleChoice
            label="Largest height"
            value={rows}
            onChange={setRows}
            options={[
              [6, 'Six rows'],
              [3, 'Three rows'],
              [10, 'Ten rows'],
            ]}
          />
        </ExampleSettings>
        <ExamplePreview id="sender-compose" title={t('Write and send a message')}>
          <div className="genux-sender-example">
            <GenUXSender
              label={t('Message')}
              value={draft}
              onChange={setDraft}
              onSubmit={() => setSending(true)}
              onCancel={() => setSending(false)}
              sending={sending}
              submitOn={submitOn}
              maxRows={rows}
              placeholder={t('Ask what still needs a decision')}
            />
            <p>
              {sent.length
                ? t('Last message: {message}', { message: sent[sent.length - 1] ?? '' })
                : t('Nothing sent yet in this local example.')}
            </p>
          </div>
        </ExamplePreview>
        <ExamplePreview id="sender-read-only" title={t('A read-only conversation')}>
          <div className="genux-sender-example">
            <GenUXSender
              readOnly
              label={t('Archived message')}
              value={t('This conversation was archived on 12 December.')}
              onChange={() => {}}
              onSubmit={() => {}}
              help={t('An archived conversation keeps its text but accepts no new message.')}
            />
          </div>
        </ExamplePreview>
      </GenUXXProvider>
    </GenUXProvider>
  );
}
