import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXDivider from './GenUXDivider';
import { useI18n } from './useI18n';

export default function DividerDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [variant, setVariant] = useState<'solid' | 'dashed' | 'dotted'>('solid');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [placement, setPlacement] = useState<'start' | 'center' | 'end'>('center');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Divider">
        <ExampleChoice
          label="Rail style"
          value={variant}
          onChange={setVariant}
          options={[
            ['solid', 'Solid'],
            ['dashed', 'Dashed'],
            ['dotted', 'Dotted'],
          ]}
        />
        <ExampleChoice
          label="Surrounding space"
          value={size}
          onChange={setSize}
          options={[
            ['md', 'Regular'],
            ['sm', 'Compact'],
            ['lg', 'Roomy'],
          ]}
        />
        <ExampleChoice
          label="Text placement"
          value={placement}
          onChange={setPlacement}
          options={[
            ['center', 'Centered'],
            ['start', 'At the start'],
            ['end', 'At the end'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="divider-sections" title={t('Separate two sections')}>
        <div className="genux-divider-example">
          <p>{t('Delivery address and contact details for this order.')}</p>
          <GenUXDivider variant={variant} size={size} />
          <p>{t('Payment method and invoice preferences for this order.')}</p>
        </div>
      </ExamplePreview>
      <ExamplePreview id="divider-labelled" title={t('Name the boundary')}>
        <div className="genux-divider-example">
          <p>{t('Items already prepared for pickup.')}</p>
          <GenUXDivider text={t('Waiting items')} textPlacement={placement} variant={variant} />
          <p>{t('Items the collection point is still preparing.')}</p>
        </div>
      </ExamplePreview>
      <ExamplePreview id="divider-inline" title={t('Separate inline actions')}>
        <div className="genux-divider-example">
          <div className="genux-divider-row">
            <a href="#divider-sections">{t('Overview')}</a>
            <GenUXDivider orientation="vertical" />
            <a href="#divider-labelled">{t('Examples')}</a>
            <GenUXDivider orientation="vertical" />
            <a href="#divider-inline">{t('API')}</a>
          </div>
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
