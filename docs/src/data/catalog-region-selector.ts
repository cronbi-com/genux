import type { ComponentDoc } from './catalog';
export const regionSelectorComponent: ComponentDoc = {
  slug: 'region-selector',
  title: 'Region selector',
  summary: 'Choose country, language and currency in one window.',
  antdComponent: 'Composition: Modal and Select',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/modal/',
  whenToUse: [
    'Offer it from the header of a store that sells abroad.',
    'Keep the choice in the host; the component stores nothing.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Save one draft',
      description:
        'The host suggests a language and a currency for a new country. Cancel keeps the saved choice.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXRegionSelector from '../src/react/GenUXRegionSelector';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-region-selector.css';

const defaults: Record<string, { locale: string; currency: string }> = {
  TR: { locale: 'tr', currency: 'TRY' },
  DE: { locale: 'de', currency: 'EUR' },
  US: { locale: 'en', currency: 'USD' },
};
export default function Example() {
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState({ country: 'TR', locale: 'tr', currency: 'TRY' });
  return (
    <GenUXProvider appearance="docs">
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <div>
          <GenUXButton
            fill="outline"
            text={[region.country, region.locale.toUpperCase(), region.currency].join(' / ')}
            onClick={() => setOpen(true)}
          />
        </div>
        <GenUXRegionSelector
          open={open}
          onOpenChange={setOpen}
          value={region}
          onSave={setRegion}
          suggest={country => defaults[country] ?? {}}
          options={{
            countries: [
              { id: 'TR', label: t('Türkiye') },
              { id: 'DE', label: t('Germany') },
              { id: 'US', label: t('United States') },
            ],
            locales: [
              { id: 'tr', label: 'Türkçe' },
              { id: 'de', label: 'Deutsch' },
              { id: 'en', label: 'English' },
            ],
            currencies: [
              { id: 'TRY', label: 'TRY' },
              { id: 'EUR', label: 'EUR' },
              { id: 'USD', label: 'USD' },
            ],
          }}
        />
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
      description: 'Whether the window is open.',
    },
    {
      property: 'value',
      type: '{ country; locale; currency }',
      defaultValue: 'Required',
      description: 'The saved choice.',
    },
    {
      property: 'options',
      type: '{ countries; locales; currencies }',
      defaultValue: 'Required',
      description: 'Lists of { id, label }. Name each language in that language.',
    },
    {
      property: 'suggest',
      type: '(country: string) => Partial<value>',
      defaultValue: 'undefined',
      description: 'Language and currency to offer for a new country.',
    },
    {
      property: 'onSave',
      type: '(value) => void',
      defaultValue: 'Required',
      description: 'Runs once, from Save.',
    },
    {
      property: 'onOpenChange',
      type: '(open: boolean) => void',
      defaultValue: 'Required',
      description: 'Reports opening and closing.',
    },
  ],
  accessibility: ['Each field has a visible label and the country list can be searched.'],
  notes: ['On a phone the window sits at the bottom edge and Save stays in view.'],
};
