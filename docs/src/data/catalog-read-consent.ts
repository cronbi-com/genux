import type { ComponentDoc } from './catalog';
export const readConsentComponent: ComponentDoc = {
  slug: 'read-consent',
  title: 'Read consent',
  summary: 'Tick a box only after its text has been read to the end.',
  antdComponent: 'Composition: Checkbox and Modal',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/checkbox/',
  whenToUse: [
    'Use it for a contract or a privacy notice before an order or a sign-up.',
    'Use the notice kind for a text that is only read, never accepted.',
  ],
  examples: [
    {
      id: 'agreement',
      title: 'Agreement',
      description: 'The button opens at the end of the text. Taking the tick away needs no window.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXReadConsent from '../src/react/GenUXReadConsent';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-read-consent.css';

export default function Example() {
  const { t } = useI18n();
  const [checked, setChecked] = useState(false);
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'notice',
      title: 'Short notice',
      description: 'A text that fits needs no scrolling, and a notice never says accept.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXReadConsent from '../src/react/GenUXReadConsent';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-read-consent.css';

export default function Example() {
  const { t } = useI18n();
  const [checked, setChecked] = useState(false);
  return (
    <GenUXProvider appearance="docs">
      <GenUXReadConsent
        kind="notice"
        checked={checked}
        onChange={setChecked}
        label={t('I have read the privacy notice')}
        title={t('Privacy notice')}
      >
        <p>{t('We use your address only to deliver the order.')}</p>
      </GenUXReadConsent>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'kind',
      type: "'agreement' | 'notice'",
      defaultValue: 'Required',
      description: 'A notice is read; an agreement is read and accepted.',
    },
    {
      property: 'checked',
      type: 'boolean',
      defaultValue: 'Required',
      description: 'Whether the box is ticked.',
    },
    {
      property: 'label',
      type: 'ReactNode',
      defaultValue: 'Required',
      description: 'The text beside the box.',
    },
    {
      property: 'title',
      type: 'string',
      defaultValue: 'Required',
      description: 'Title of the window that holds the text.',
    },
    {
      property: 'children',
      type: 'ReactNode',
      defaultValue: 'Required',
      description: 'The full text.',
    },
    {
      property: 'onChange',
      type: '(checked: boolean) => void',
      defaultValue: 'Required',
      description: 'Reports a tick from the window, or its removal.',
    },
  ],
  accessibility: ['The text takes keyboard focus, so the arrow and page keys scroll it.'],
  notes: ['Keep the version and the time of the consent in the host.'],
};
