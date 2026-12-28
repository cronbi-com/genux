import type { ComponentDoc } from './catalog';
export const bottomBarComponent: ComponentDoc = {
  slug: 'bottom-bar',
  title: 'Bottom bar',
  summary: 'Main navigation at the lower edge of a phone.',
  antdComponent: 'Composition: Badge and Flex',
  category: 'Navigation',
  sourceUrl: 'https://ant.design/components/badge/',
  whenToUse: [
    'Offer three to five main destinations on a phone.',
    'Decide in the host on which screens it appears.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Badges and the active page',
      description: 'Icon and text stay together; more than 99 prints 99+.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBottomBar from '../src/react/GenUXBottomBar';
import '../src/styles/genux-badge.css';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-bottom-bar.css';

export default function Example() {
  const { t } = useI18n();
  const [page, setPage] = useState('home');
  return (
    <GenUXProvider appearance="docs">
      <GenUXBottomBar
        position="static"
        activeKey={page}
        onSelect={setPage}
        items={[
          { key: 'home', label: t('Start page'), icon: 'house' },
          { key: 'search', label: t('Search'), icon: 'search' },
          { key: 'messages', label: t('Messages'), icon: 'chat-circle', badge: 3 },
          { key: 'orders', label: t('Orders'), icon: 'file-text', badge: 128 },
          { key: 'account', label: t('Account'), icon: 'user' },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'links',
      title: 'Real links',
      description: 'An item with an address can open in a new tab.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBottomBar from '../src/react/GenUXBottomBar';
import '../src/styles/genux-badge.css';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-bottom-bar.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXBottomBar
        position="static"
        activeKey="home"
        items={[
          { key: 'home', label: t('Start page'), icon: 'house', href: '#bottom-bar' },
          { key: 'search', label: t('Search'), icon: 'search', href: '#bottom-bar' },
          { key: 'account', label: t('Account'), icon: 'user', href: '#bottom-bar' },
        ]}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'items',
      type: '{ key; label; icon; href?; badge? }[]',
      defaultValue: 'Required',
      description: 'Three to five destinations.',
    },
    {
      property: 'activeKey',
      type: 'string',
      defaultValue: 'Required',
      description: 'The page that is open.',
    },
    {
      property: 'onSelect',
      type: '(key: string) => void',
      defaultValue: 'undefined',
      description: 'Reports the chosen item, links included.',
    },
    {
      property: 'position',
      type: "'fixed' | 'static'",
      defaultValue: 'fixed',
      description: 'Fixed sits at the bottom of the window; static stays in the page.',
    },
  ],
  accessibility: ['The active page is marked with aria-current, a background and a heavier text.'],
  notes: [
    'The bar adds the safe area of the phone and keeps room for itself at the end of the page.',
  ],
};
