import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXIconPicker from './GenUXIconPicker';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [icon, setIcon] = useState('chart-bar');
  return (
    <GenUXIconPicker
      label={t('Category icon')}
      value={icon}
      onChange={setIcon}
      categories={[
        {
          id: 'trade',
          label: t('Reports'),
          icons: ['chart-bar', 'file-text', 'folder', 'users', 'squares-four'],
        },
      ]}
    />
  );
}

function CustomExample() {
  const { t } = useI18n();
  const [icon, setIcon] = useState('');
  return <GenUXIconPicker label={t('Category icon')} value={icon} onChange={setIcon} allowCustom />;
}

export default function IconPickerDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="icon-picker-basic" title={t('Search and categories')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="icon-picker-custom" title={t('Another name')}>
        <CustomExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
