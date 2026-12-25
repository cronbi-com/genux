import type { ComponentDoc } from './catalog';
export const senderComponent: ComponentDoc = {
  slug: 'sender',
  title: 'Sender',
  summary:
    'Write and send a message with a named field, an explicit send key and a draft the component never clears on its own.',
  antdComponent: 'Sender (Ant Design X)',
  category: 'AI conversation',
  sourceUrl: 'https://x.ant.design/components/sender',
  whenToUse: [
    'As the composer of a conversation, where sending is the main action of the whole screen.',
    'When sending takes time and the person must be able to cancel without losing the draft.',
    'Use Input.TextArea for a note that is saved with a form rather than sent as a message.',
  ],
  examples: [
    {
      id: 'compose',
      title: 'Write and send a message',
      description:
        'The host owns the draft and decides what survives a send. An empty or whitespace-only message is never submitted, and sending can be cancelled while the text stays in place.',
      code: `import { useEffect, useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import GenUXSender from '../src/react/GenUXSender';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-composer.css';

export default function Example({ submitOn = 'enter' }: { submitOn?: 'enter' | 'shiftEnter' } = {}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  useEffect(() => {
    if (!sending) return;
    const handle = setTimeout(() => {
      setSending(false);
      setDraft('');
    }, 900);
    return () => clearTimeout(handle);
  }, [sending]);

  return (
    <GenUXProvider appearance="docs">
      <GenUXXProvider>
        <div className="genux-sender-example">
          <GenUXSender
            label={t('Message')}
            value={draft}
            onChange={setDraft}
            onSubmit={() => setSending(true)}
            onCancel={() => setSending(false)}
            sending={sending}
            submitOn={submitOn}
            placeholder={t('Ask what still needs a decision')}
          />
        </div>
      </GenUXXProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'read-only',
      title: 'A read-only conversation',
      description:
        'An archived conversation keeps its text readable and accepts nothing new. The status says so instead of leaving a field that silently refuses input.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import GenUXSender from '../src/react/GenUXSender';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-composer.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXXProvider>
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
      </GenUXXProvider>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXSender wraps Ant Design X Sender. Native speech, paste and action slots stay intact; GenUX names the text area, fixes the submit contract and keeps the draft under the host.',
  api: [
    {
      property: 'id / label',
      type: 'string / string',
      defaultValue: 'Generated / Required',
      description:
        'Stable identity and a visible label. The label also names the text area itself, which native Sender does not do on its own.',
    },
    {
      property: 'value / onChange',
      type: 'string / (value: string) => void',
      defaultValue: 'Required',
      description:
        'The controlled draft, updated immediately. The component never clears it; clearing after a successful send is the host’s decision.',
    },
    {
      property: 'onSubmit',
      type: '(message: string) => void',
      defaultValue: 'Required',
      description:
        'Receives the trimmed message. An empty or whitespace-only draft, and a draft already being sent, never submit.',
    },
    {
      property: 'sending / onCancel',
      type: 'boolean / () => void',
      defaultValue: 'false / undefined',
      description:
        'While sending, the send action becomes a cancel action. Cancelling keeps the text, so nothing is lost when a request is abandoned.',
    },
    {
      property: 'submitOn',
      type: "'enter' | 'shiftEnter'",
      defaultValue: "'enter'",
      description:
        'Which key sends. Use shiftEnter when Enter must keep inserting new lines; the status text always states the current rule.',
    },
    {
      property: 'placeholder / help / maxRows',
      type: 'string / string / number',
      defaultValue: 'undefined / undefined / 6',
      description:
        'A short example, linked guidance and the largest height before the field scrolls. A placeholder is never the only label.',
    },
    {
      property: 'disabled / readOnly / footer',
      type: 'boolean / boolean / ReactNode',
      defaultValue: 'false / false / undefined',
      description:
        'An unavailable or archived composer keeps its text readable. The footer holds composer extensions such as a suggestion list.',
    },
  ],
  nativeApi: [
    {
      property: 'value / onChange / onSubmit / onCancel',
      type: 'string / function / function / function',
      defaultValue: 'Controlled by GenUX',
      description:
        'Native controlled draft and the submit and cancel events. GenUX adds the emptiness and in-flight guards before calling the host.',
    },
    {
      property: 'components.input',
      type: 'ComponentType<TextAreaProps>',
      defaultValue: 'Named text area',
      description:
        'Native slot for the editing surface. GenUX supplies an Ant Design text area that already carries the label, the id and the guidance.',
    },
    {
      property: 'submitType / autoSize',
      type: "'enter' | 'shiftEnter' / object",
      defaultValue: "'enter' / 2–6 rows",
      description:
        'Native submit key and growth. The field grows with the draft and then scrolls inside itself.',
    },
    {
      property: 'loading / readOnly / disabled',
      type: 'boolean / boolean / boolean',
      defaultValue: 'false',
      description:
        'Native in-flight, read-only and unavailable presentations, including the native cancel action while loading.',
    },
  ],
  accessibility: [
    'The visible label names the text area; guidance and the status message stay associated with the same field.',
    'The current send rule is stated in text, so Enter versus Shift and Enter never has to be discovered by trial.',
    'Send, cancel and clear keep their own 32 px targets and readable names from the shared X dictionary.',
    'Sending, cancelling and read-only states are announced politely rather than signalled by a spinner alone.',
  ],
  notes: [
    'Examples use a local timer. No message is delivered, stored or answered.',
    'Speech input is left to the native component and is not enabled in these examples.',
    'Only this documentation route loads the composer stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
