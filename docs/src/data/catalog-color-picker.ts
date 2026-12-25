import type { ComponentDoc } from './catalog';
export const colorPickerComponent: ComponentDoc = {
  slug: 'color-picker',
  title: 'ColorPicker',
  summary:
    'Choose a colour from named presets or by typing a hex value. The visual panel is a convenience; the hex value is the contract.',
  antdComponent: 'ColorPicker',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/color-picker/',
  whenToUse: [
    'When a colour is genuinely a free choice, such as a collection colour or a label colour.',
    'Offer named presets first. A named colour is easier to recognize, repeat and describe than a point on a gradient.',
    'Do not use a colour as the only way to tell two things apart; pair it with a name, an icon or a shape.',
  ],
  examples: [
    {
      id: 'presets',
      title: 'Choose a brand colour',
      description:
        'Presets carry a readable name, so the chosen colour is announced as “Studio blue (#2F6FEB)” rather than as a swatch. Any other colour is announced as its hex value.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXColorPicker, { type GenUXColorPreset } from '../src/react/GenUXColorPicker';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-color-picker.css';

export default function Example({ allowClear = true }: { allowClear?: boolean } = {}) {
  const { t } = useI18n();
  const [brand, setBrand] = useState<string | null>('#2F6FEB');
  const presets: readonly GenUXColorPreset[] = [
    {
      label: t('Brand colours'),
      colors: ['#2F6FEB', '#1F9D55', '#C2410C'],
      names: [t('Studio blue'), t('Release green'), t('Alert orange')],
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-color-picker-example">
        <GenUXColorPicker
          label={t('Collection colour')}
          value={brand}
          onChange={setBrand}
          presets={presets}
          allowClear={allowClear}
          help={t('Named presets are announced by name; any other colour is announced as hex.')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'typed',
      title: 'Enter a hex value',
      description:
        'The hex field is a real text input, so the colour can be read, copied and entered without a pointer. A partial value stays in the field until it is a complete colour.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXColorPicker from '../src/react/GenUXColorPicker';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-color-picker.css';

export default function Example() {
  const { t } = useI18n();
  const [accent, setAccent] = useState<string | null>(null);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-color-picker-example">
        <GenUXColorPicker
          allowClear
          label={t('Accent colour')}
          value={accent}
          onChange={setAccent}
          help={t('A partial value stays in the field until it is a complete hex colour.')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'locked',
      title: 'A locked colour',
      description:
        'A disabled field keeps the current colour readable as text and reports that changing it is unavailable.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXColorPicker from '../src/react/GenUXColorPicker';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-color-picker.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-color-picker-example">
        <GenUXColorPicker
          disabled
          label={t('Theme colour')}
          value="#1F9D55"
          onChange={() => {}}
          help={t('The theme owner controls this colour in this local example.')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXColorPicker wraps installed native Ant Design ColorPicker and pairs it with a typed hex field. Native presets, panel and clearing stay intact; GenUX owns the visible label, the hex contract and the announced colour.',
  api: [
    {
      property: 'id / label',
      type: 'string / string',
      defaultValue: 'Generated / Required',
      description:
        'Stable identity and a visible label that names both the swatch trigger and the hex field.',
    },
    {
      property: 'value / onChange',
      type: 'string | null / (value: string | null) => void',
      defaultValue: 'Required',
      description:
        'An uppercase six-digit hex colour, or null when nothing is chosen. A malformed value is treated as no colour rather than rendered as a guess.',
    },
    {
      property: 'presets',
      type: 'readonly GenUXColorPreset[]',
      defaultValue: 'undefined',
      description:
        'Groups of hex colours with an optional readable name for each. A named preset is announced by its name; the names and the colours stay in the same order.',
    },
    {
      property: 'allowClear',
      type: 'boolean',
      defaultValue: 'false',
      description:
        'Offers a clear action and lets an empty hex field report no colour. Keep it off when a colour is required.',
    },
    {
      property: 'help / disabled',
      type: 'string / boolean',
      defaultValue: 'undefined / ConfigProvider value or false',
      description:
        'Linked guidance, and a disabled field that keeps the current colour and guidance readable.',
    },
  ],
  nativeApi: [
    {
      property: 'value / onChange / onClear',
      type: 'ColorValueType / (value, css) => void / () => void',
      defaultValue: 'Controlled by GenUX',
      description:
        'Native colour state. GenUX reads the CSS string, normalizes it to uppercase hex and reports that single value.',
    },
    {
      property: 'format / disabledFormat / disabledAlpha',
      type: 'ColorFormatType / boolean / boolean',
      defaultValue: "'hex' / true / true",
      description:
        'The panel is fixed to opaque hex, so the documented value shape cannot change under the caller.',
    },
    {
      property: 'presets',
      type: 'PresetsItem[]',
      defaultValue: 'From presets',
      description:
        'Native preset groups. GenUX keeps the readable names outside the panel so they can be announced with the value.',
    },
    {
      property: 'allowClear / getPopupContainer',
      type: 'boolean / function',
      defaultValue: 'false / contained',
      description:
        'Native clear action, and a panel contained by the field wrapper rather than the page body.',
    },
  ],
  accessibility: [
    'The visible label names the swatch trigger and the hex field, and the chosen colour is announced by name or hex value.',
    'The hex field is a real text input, so a colour can be read, typed and copied without using the gradient panel at all.',
    'The trigger keeps a 48 px target and preset swatches at least 32 px. A colour is never the only signal in the examples.',
    'An incomplete hex value is marked invalid on its own field without clearing the committed colour.',
  ],
  notes: [
    'The native gradient panel is pointer-oriented. The typed hex field is the keyboard path, which is why it is part of the component rather than an example.',
    'Alpha and alternative formats are switched off, so the value is always an opaque six-digit hex string.',
    'Only this documentation route loads the ColorPicker stylesheet. No theme token is changed and no Storybook approval is implied.',
  ],
};
