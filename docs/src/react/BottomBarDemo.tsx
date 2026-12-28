import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXBottomBar from './GenUXBottomBar';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [page, setPage] = useState('home');
  return (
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
  );
}

function LinksExample() {
  const { t } = useI18n();

  return (
    <GenUXBottomBar
      position="static"
      activeKey="home"
      items={[
        { key: 'home', label: t('Start page'), icon: 'house', href: '#bottom-bar' },
        { key: 'search', label: t('Search'), icon: 'search', href: '#bottom-bar' },
        { key: 'account', label: t('Account'), icon: 'user', href: '#bottom-bar' },
      ]}
    />
  );
}

export default function BottomBarDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="bottom-bar-basic" title={t('Badges and the active page')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="bottom-bar-links" title={t('Real links')}>
        <LinksExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
