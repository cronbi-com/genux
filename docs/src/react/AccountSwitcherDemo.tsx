import { useState, useEffect } from 'react';
import { useI18n } from './useI18n';
import GenUXAccountSwitcher from './GenUXAccountSwitcher';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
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
    <GenUXAccountSwitcher
      value={store}
      pending={!!next}
      onChange={setNext}
      accounts={[
        { id: 'north', name: t('North branch'), meta: t('Store owner') },
        { id: 'market', name: t('Market branch with a long store name'), meta: t('Editor') },
      ]}
    />
  );
}

function SingleExample() {
  const { t } = useI18n();

  return (
    <GenUXAccountSwitcher
      value="north"
      onChange={() => {}}
      accounts={[{ id: 'north', name: t('North branch'), meta: t('Store owner') }]}
    />
  );
}

export default function AccountSwitcherDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="account-switcher-basic" title={t('Switch with a pending state')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="account-switcher-single" title={t('One store')}>
        <SingleExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
