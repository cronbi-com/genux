import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXButton from './GenUXButton';
import GenUXRegionSelector from './GenUXRegionSelector';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
const defaults: Record<string, { locale: string; currency: string }> = {
  TR: { locale: 'tr', currency: 'TRY' },
  DE: { locale: 'de', currency: 'EUR' },
  US: { locale: 'en', currency: 'USD' },
};

function BasicExample() {
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState({ country: 'TR', locale: 'tr', currency: 'TRY' });
  return (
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
  );
}

export default function RegionSelectorDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="region-selector-basic" title={t('Save one draft')}>
        <BasicExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
