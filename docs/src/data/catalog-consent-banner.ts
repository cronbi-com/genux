import type { ComponentDoc } from './catalog';
export const consentBannerComponent: ComponentDoc = {
  slug: 'consent-banner',
  title: 'Consent banner',
  summary: 'Ask for cookie consent with equal accept and reject.',
  antdComponent: 'Composition: Drawer, Switch and Button',
  category: 'Feedback',
  sourceUrl: 'https://ant.design/components/switch/',
  whenToUse: [
    'Show it before any optional cookie or script runs.',
    'Store the choice in the host and offer the settings again later.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Equal choices',
      description: 'Accept and reject have the same size and weight; categories open in a panel.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXConsentBanner from '../src/react/GenUXConsentBanner';
import GenUXButton from '../src/react/GenUXButton';
import type { GenUXConsentValue } from '../src/react/GenUXConsentBanner';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-consent-banner.css';

export default function Example() {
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
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'open',
      type: 'boolean',
      defaultValue: 'Required',
      description: 'Whether the banner is shown.',
    },
    {
      property: 'categories',
      type: '{ id; label; description; required? }[]',
      defaultValue: 'Required',
      description: 'Cookie categories. A required one is locked on.',
    },
    {
      property: 'value',
      type: 'Record<string, boolean>',
      defaultValue: 'Required',
      description: 'The stored choice. A missing category starts off.',
    },
    {
      property: 'onAccept',
      type: '() => void',
      defaultValue: 'Required',
      description: 'Runs from Accept all.',
    },
    {
      property: 'onReject',
      type: '() => void',
      defaultValue: 'Required',
      description: 'Runs from Reject optional.',
    },
    {
      property: 'onSave',
      type: '(value) => void',
      defaultValue: 'Required',
      description: 'Reports the choice made in the settings.',
    },
    {
      property: 'position',
      type: "'fixed' | 'static'",
      defaultValue: 'fixed',
      description: 'Fixed sits at the bottom of the window; static stays in the page.',
    },
  ],
  accessibility: ['The banner is a named region. It never takes the focus or blocks the page.'],
  notes: ['The component sets no cookie and starts no script.'],
};
