import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXReadConsent from './GenUXReadConsent';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function AgreementExample() {
  const { t } = useI18n();
  const [checked, setChecked] = useState(false);
  return (
    <GenUXReadConsent
      kind="agreement"
      checked={checked}
      onChange={setChecked}
      label={t('I accept the distance selling agreement')}
      title={t('Distance selling agreement')}
    >
      {Array.from({ length: 12 }, (_, index) => (
        <p key={index}>
          {t(
            'Clause {number}. This sample clause stands for the text of your own agreement. It is long enough to need scrolling.',
            { number: index + 1 },
          )}
        </p>
      ))}
    </GenUXReadConsent>
  );
}

function NoticeExample() {
  const { t } = useI18n();
  const [checked, setChecked] = useState(false);
  return (
    <GenUXReadConsent
      kind="notice"
      checked={checked}
      onChange={setChecked}
      label={t('I have read the privacy notice')}
      title={t('Privacy notice')}
    >
      <p>{t('We use your address only to deliver the order.')}</p>
    </GenUXReadConsent>
  );
}

export default function ReadConsentDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="read-consent-agreement" title={t('Agreement')}>
        <AgreementExample />
      </ExamplePreview>
      <ExamplePreview id="read-consent-notice" title={t('Short notice')}>
        <NoticeExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
