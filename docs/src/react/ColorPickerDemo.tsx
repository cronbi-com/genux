import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXColorPicker, { type GenUXColorPreset } from './GenUXColorPicker';
import { useI18n } from './useI18n';

export default function ColorPickerDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [brand, setBrand] = useState<string | null>('#2F6FEB');
  const [accent, setAccent] = useState<string | null>(null);
  const [clearing, setClearing] = useState<'optional' | 'required'>('optional');
  const presets: readonly GenUXColorPreset[] = [
    {
      label: t('Brand colours'),
      colors: ['#2F6FEB', '#1F9D55', '#C2410C'],
      names: [t('Studio blue'), t('Release green'), t('Alert orange')],
    },
    {
      label: t('Neutral colours'),
      colors: ['#111827', '#6B7280', '#F3F4F6'],
      names: [t('Ink'), t('Muted grey'), t('Panel grey')],
    },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="ColorPicker">
        <ExampleChoice
          label="Clearing"
          value={clearing}
          onChange={setClearing}
          options={[
            ['optional', 'The colour may be cleared'],
            ['required', 'A colour is required'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="color-picker-presets" title={t('Choose a brand colour')}>
        <div className="genux-color-picker-example">
          <GenUXColorPicker
            label={t('Collection colour')}
            value={brand}
            onChange={setBrand}
            presets={presets}
            allowClear={clearing === 'optional'}
            help={t('Named presets are announced by name; any other colour is announced as hex.')}
          />
          <p className="genux-color-picker-sample" style={{ borderColor: brand ?? 'var(--line)' }}>
            {t('A card boundary painted with the chosen colour.')}
          </p>
        </div>
      </ExamplePreview>
      <ExamplePreview id="color-picker-typed" title={t('Enter a hex value')}>
        <div className="genux-color-picker-example">
          <GenUXColorPicker
            allowClear
            label={t('Accent colour')}
            value={accent}
            onChange={setAccent}
            help={t('A partial value stays in the field until it is a complete hex colour.')}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="color-picker-locked" title={t('A locked colour')}>
        <div className="genux-color-picker-example">
          <GenUXColorPicker
            disabled
            label={t('Theme colour')}
            value="#1F9D55"
            onChange={() => {}}
            presets={presets}
            help={t('The theme owner controls this colour in this local example.')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
