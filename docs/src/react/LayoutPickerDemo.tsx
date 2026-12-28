import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXLayoutPicker from './GenUXLayoutPicker';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [layout, setLayout] = useState('even');
  return (
    <GenUXLayoutPicker
      value={layout}
      onApply={setLayout}
      replacesContent
      presets={[
        {
          id: 'even',
          label: t('Four equal boxes'),
          slots: [
            [2, 1],
            [2, 1],
            [2, 1],
            [2, 1],
          ],
        },
        {
          id: 'lead',
          label: t('One large box'),
          slots: [
            [4, 2],
            [2, 1],
            [2, 1],
          ],
        },
        {
          id: 'side',
          label: t('Large box and side list'),
          slots: [
            [3, 3],
            [1, 1],
            [1, 1],
            [1, 1],
          ],
        },
      ]}
    />
  );
}

export default function LayoutPickerDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="layout-picker-basic" title={t('Choose, then apply')}>
        <BasicExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
