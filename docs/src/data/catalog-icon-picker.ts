import type { ComponentDoc } from './catalog';
export const iconPickerComponent: ComponentDoc = {
  slug: 'icon-picker',
  title: 'Icon picker',
  summary: 'Choose an icon from the registered set.',
  antdComponent: 'Composition: Popover and Input',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/popover/',
  whenToUse: [
    'Let people pick the icon of a category, a menu item or a feature.',
    'Store the icon name, not a drawing.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Search and categories',
      description: 'The arrows move through the icons and Escape returns to the field.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXIconPicker from '../src/react/GenUXIconPicker';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-status.css';
import '../src/styles/genux-icon-picker.css';

export default function Example() {
  const { t } = useI18n();
  const [icon, setIcon] = useState('chart-bar');
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'custom',
      title: 'Another name',
      description: 'A name outside the set is allowed with a warning.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXIconPicker from '../src/react/GenUXIconPicker';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-status.css';
import '../src/styles/genux-icon-picker.css';

export default function Example() {
  const { t } = useI18n();
  const [icon, setIcon] = useState('');
  return (
    <GenUXProvider appearance="docs">
      <GenUXIconPicker label={t('Category icon')} value={icon} onChange={setIcon} allowCustom />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Names the field and the list.',
    },
    {
      property: 'value',
      type: 'string',
      defaultValue: 'undefined',
      description: 'The chosen icon name.',
    },
    {
      property: 'onChange',
      type: '(value: string) => void',
      defaultValue: 'Required',
      description: 'Reports the chosen name.',
    },
    {
      property: 'categories',
      type: '{ id: string; label: string; icons: string[] }[]',
      defaultValue: 'undefined',
      description: 'Groups of registered names. Unknown names are left out.',
    },
    {
      property: 'allowCustom',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Adds a field for a name outside the set.',
    },
  ],
  accessibility: ['Every icon is a named option and one Tab stop leads into the grid.'],
  notes: ['The list comes from the local icon set; no icon is loaded from another server.'],
};
