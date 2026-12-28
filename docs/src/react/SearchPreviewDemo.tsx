import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXSearchPreview from './GenUXSearchPreview';
import GenUXProvider from './GenUXProvider';
import type { GenUXSearchDevice } from './GenUXSearchPreview';
import ExamplePreview from './ExamplePreview';

function DeviceExample() {
  const { t } = useI18n();
  const [device, setDevice] = useState<GenUXSearchDevice>('desktop');
  return (
    <GenUXSearchPreview
      device={device}
      onDeviceChange={setDevice}
      url="https://shop.example/kitchen/steel-water-bottle"
      title={t('Steel water bottle, 750 ml, keeps drinks cold for 24 hours at home and outdoors')}
      description={t(
        'Double-walled steel bottle with a leak-proof lid. Choose from six colors, order single pieces or cartons, and see the delivery date for your address before you pay.',
      )}
    />
  );
}

function MissingExample() {
  return <GenUXSearchPreview url="shop.example" />;
}

export default function SearchPreviewDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="search-preview-device" title={t('Desktop and phone')}>
        <DeviceExample />
      </ExamplePreview>
      <ExamplePreview id="search-preview-missing" title={t('Missing fields')}>
        <MissingExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
