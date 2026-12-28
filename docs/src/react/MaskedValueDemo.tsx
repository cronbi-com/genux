import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXMaskedValue from './GenUXMaskedValue';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function RevealExample() {
  const { t } = useI18n();
  const [value, setValue] = useState<number>();
  return (
    <GenUXMaskedValue
      value={value}
      currency="TRY"
      hint={t('Only finance managers can see the cost.')}
      onReveal={() => setValue(18450)}
    />
  );
}

function ClosedExample() {
  const { t } = useI18n();

  return <GenUXMaskedValue hint={t('Your role does not include margins.')} />;
}

function TrendExample() {
  const { t } = useI18n();

  return (
    <div className="genux-masked-value">
      <GenUXMaskedValue
        positive
        value={1240}
        currency="USD"
        hint={t('Your role does not include margins.')}
      />
      <GenUXMaskedValue
        positive
        value={-320.5}
        currency="USD"
        hint={t('Your role does not include margins.')}
      />
    </div>
  );
}

export default function MaskedValueDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="masked-value-reveal" title={t('Reveal on request')}>
        <RevealExample />
      </ExamplePreview>
      <ExamplePreview id="masked-value-closed" title={t('Closed without a request')}>
        <ClosedExample />
      </ExamplePreview>
      <ExamplePreview id="masked-value-trend" title={t('Gain and loss')}>
        <TrendExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
