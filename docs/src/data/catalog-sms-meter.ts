import type { ComponentDoc } from './catalog';
export const smsMeterComponent: ComponentDoc = {
  slug: 'sms-meter',
  title: 'SMS meter',
  summary: 'Count the characters of a text message and how many SMS it takes.',
  antdComponent: 'Composition: Input and Typography',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/input/',
  whenToUse: [
    'Place it under the message field while people write.',
    'Measure the finished text, with sample data in place of variables.',
  ],
  examples: [
    {
      id: 'live',
      title: 'While writing',
      description: 'Edit the message to see its length, parts and encoding.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXInput from '../src/react/GenUXInput';
import GenUXSmsMeter from '../src/react/GenUXSmsMeter';
import '../src/styles/genux-sms-meter.css';

export default function Example() {
  const { t } = useI18n();
  const [text, setText] = useState('Your order GX-284 is ready. Total: 45 €');
  return (
    <GenUXProvider appearance="docs">
      <div className="genux-sms-example">
        <GenUXInput.TextArea
          aria-label={t('Message')}
          rows={3}
          value={text}
          onChange={event => setText(event.target.value)}
        />
        <GenUXSmsMeter text={text} />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'unicode',
      title: 'Unicode message',
      description: 'Simplify replaces the characters that shorten each part.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSmsMeter from '../src/react/GenUXSmsMeter';
import '../src/styles/genux-sms-meter.css';

export default function Example() {
  const [text, setText] = useState('Siparişiniz hazır. Teslim noktası: Çarşı şubesi.');
  return (
    <GenUXProvider appearance="docs">
      <div className="genux-sms-example">
        <p>{text}</p>
        <GenUXSmsMeter
          text={text}
          canEdit
          onSimplify={() => setText('Siparisiniz hazir. Teslim noktasi: Carsi subesi.')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'text',
      type: 'string',
      defaultValue: 'Required',
      description: 'The final message, with sample data in place of variables.',
    },
    {
      property: 'canEdit',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Allow the simplify action.',
    },
    {
      property: 'onSimplify',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Ask the host to replace the characters that need Unicode.',
    },
  ],
  accessibility: ['The result is a status message, so it is announced after a change.'],
  notes: [
    'GSM-7 holds 160 characters, or 153 in each of several parts. Unicode holds 70, or 67. Extension characters such as € count twice.',
  ],
};
