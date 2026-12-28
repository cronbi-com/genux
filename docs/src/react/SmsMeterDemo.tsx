import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXInput from './GenUXInput';
import GenUXSmsMeter from './GenUXSmsMeter';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function LiveExample() {
  const { t } = useI18n();
  const [text, setText] = useState('Your order GX-284 is ready. Total: 45 €');
  return (
    <div className="genux-sms-example">
      <GenUXInput.TextArea
        aria-label={t('Message')}
        rows={3}
        value={text}
        onChange={event => setText(event.target.value)}
      />
      <GenUXSmsMeter text={text} />
    </div>
  );
}

function UnicodeExample() {
  const [text, setText] = useState('Siparişiniz hazır. Teslim noktası: Çarşı şubesi.');
  return (
    <div className="genux-sms-example">
      <p>{text}</p>
      <GenUXSmsMeter
        text={text}
        canEdit
        onSimplify={() => setText('Siparisiniz hazir. Teslim noktasi: Carsi subesi.')}
      />
    </div>
  );
}

export default function SmsMeterDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="sms-meter-live" title={t('While writing')}>
        <LiveExample />
      </ExamplePreview>
      <ExamplePreview id="sms-meter-unicode" title={t('Unicode message')}>
        <UnicodeExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
