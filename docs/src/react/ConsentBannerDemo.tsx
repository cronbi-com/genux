import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXConsentBanner from './GenUXConsentBanner';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import type { GenUXConsentValue } from './GenUXConsentBanner';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [open, setOpen] = useState(true);
  const [value, setValue] = useState<GenUXConsentValue>({ required: true });
  const finish = (next: GenUXConsentValue) => {
    setValue(next);
    setOpen(false);
  };
  const allowed = [value.analytics && t('Analytics'), value.marketing && t('Marketing')]
    .filter(Boolean)
    .join(', ');
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <GenUXConsentBanner
        position="static"
        open={open}
        value={value}
        categories={[
          {
            id: 'required',
            label: t('Required'),
            description: t('Sign-in, cart and security.'),
            required: true,
          },
          {
            id: 'analytics',
            label: t('Analytics'),
            description: t('Counts visits without your name.'),
          },
          {
            id: 'marketing',
            label: t('Marketing'),
            description: t('Shows offers you may like on other sites.'),
          },
        ]}
        onAccept={() => finish({ required: true, analytics: true, marketing: true })}
        onReject={() => finish({ required: true })}
        onSave={finish}
      />
      {!open && (
        <>
          <p role="status">{t('Optional cookies: {names}', { names: allowed || t('none') })}</p>
          <GenUXButton
            size="sm"
            fill="outline"
            text={t('Change the choice')}
            onClick={() => setOpen(true)}
          />
        </>
      )}
    </GenUXFlex>
  );
}

export default function ConsentBannerDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="consent-banner-basic" title={t('Equal choices')}>
        <BasicExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
