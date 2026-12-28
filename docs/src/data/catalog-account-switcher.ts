import type { ComponentDoc } from './catalog';
export const accountSwitcherComponent: ComponentDoc = {
  slug: 'account-switcher',
  title: 'Account switcher',
  summary: 'Switch between the stores or accounts of one person.',
  antdComponent: 'Composition: Dropdown and Avatar',
  category: 'Navigation',
  sourceUrl: 'https://ant.design/components/dropdown/',
  whenToUse: [
    'Show it in the header when a person works for more than one store.',
    'Confirm unsaved work in the host before the switch.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Switch with a pending state',
      description: 'The menu is locked until the host has switched.',
      code: `import { useState, useEffect } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAccountSwitcher from '../src/react/GenUXAccountSwitcher';
import '../src/styles/genux-dropdown.css';
import '../src/styles/genux-avatar.css';
import '../src/styles/genux-account-switcher.css';

export default function Example() {
  const { t } = useI18n();
  const [store, setStore] = useState('north');
  const [next, setNext] = useState<string>();
  useEffect(() => {
    if (!next) return;
    const timer = setTimeout(() => {
      setStore(next);
      setNext(undefined);
    }, 900);
    return () => clearTimeout(timer);
  }, [next]);
  return (
    <GenUXProvider appearance="docs">
      <GenUXAccountSwitcher
        value={store}
        pending={!!next}
        onChange={setNext}
        accounts={[
          { id: 'north', name: t('North branch'), meta: t('Store owner') },
          { id: 'market', name: t('Market branch with a long store name'), meta: t('Editor') },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'single',
      title: 'One store',
      description: 'A single store is plain information, not a menu.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAccountSwitcher from '../src/react/GenUXAccountSwitcher';
import '../src/styles/genux-dropdown.css';
import '../src/styles/genux-avatar.css';
import '../src/styles/genux-account-switcher.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXAccountSwitcher
        value="north"
        onChange={() => {}}
        accounts={[{ id: 'north', name: t('North branch'), meta: t('Store owner') }]}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'accounts',
      type: '{ id; name; meta?; avatar? }[]',
      defaultValue: 'Required',
      description: 'The stores the person may open.',
    },
    {
      property: 'value',
      type: 'string',
      defaultValue: 'Required',
      description: 'The active store.',
    },
    {
      property: 'pending',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Locks the menu while a switch is running.',
    },
    {
      property: 'onChange',
      type: '(id: string) => void',
      defaultValue: 'Required',
      description: 'Reports the chosen store; the host then changes the value.',
    },
  ],
  accessibility: ['The active store is marked with a check and with text.'],
  notes: ['A long name is shortened on the button and written in full in the menu.'],
};
