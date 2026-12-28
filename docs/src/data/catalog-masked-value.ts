import type { ComponentDoc } from './catalog';
export const maskedValueComponent: ComponentDoc = {
  slug: 'masked-value',
  title: 'Masked value',
  summary: 'Keep a restricted value closed, say why, and let the host open it.',
  antdComponent: 'Composition: Typography, Button and Tooltip',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/tooltip/',
  whenToUse: [
    'Show that a value exists while the reader may not see it.',
    'Leave the value out until permission is confirmed; never send it and hide it.',
  ],
  examples: [
    {
      id: 'reveal',
      title: 'Reveal on request',
      description: 'The host supplies the value only after the request.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMaskedValue from '../src/react/GenUXMaskedValue';
import '../src/styles/genux-masked-value.css';
import '../src/styles/genux-status.css';

export default function Example() {
  const { t } = useI18n();
  const [value, setValue] = useState<number>();
  return (
    <GenUXProvider appearance="docs">
      <GenUXMaskedValue
        value={value}
        currency="TRY"
        hint={t('Only finance managers can see the cost.')}
        onReveal={() => setValue(18450)}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'closed',
      title: 'Closed without a request',
      description: 'Without a reveal action only the reason is available.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMaskedValue from '../src/react/GenUXMaskedValue';
import '../src/styles/genux-masked-value.css';
import '../src/styles/genux-status.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXMaskedValue hint={t('Your role does not include margins.')} />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'trend',
      title: 'Gain and loss',
      description: 'A sign and a color tell a gain from a loss.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMaskedValue from '../src/react/GenUXMaskedValue';
import '../src/styles/genux-masked-value.css';
import '../src/styles/genux-status.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'value',
      type: 'number | string | null',
      defaultValue: 'undefined',
      description: 'The open value. Leave it out while the reader may not see it.',
    },
    {
      property: 'hint',
      type: 'string',
      defaultValue: 'Required',
      description: 'Why the value is closed; opens on hover and on keyboard focus.',
    },
    {
      property: 'currency',
      type: 'string',
      defaultValue: 'undefined',
      description: 'ISO 4217 code for a number value.',
    },
    {
      property: 'positive',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Paint a gain as success and a loss as error, with the sign.',
    },
    {
      property: 'onReveal',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Shows the reveal button and asks the host for the value.',
    },
  ],
  accessibility: ['The closed mark takes keyboard focus and reads the reason.'],
  notes: [
    'The component never receives a hidden value, so the page source holds nothing to uncover. The server enforces the permission.',
  ],
};
