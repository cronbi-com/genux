import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXButton from './GenUXButton';
import GenUXCommandSearch from './GenUXCommandSearch';
import GenUXProvider from './GenUXProvider';
import type { GenUXCommandResult } from './GenUXCommandSearch';
import { normalizeSearch } from '../i18n';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [last, setLast] = useState('');
  const all: GenUXCommandResult[] = [
    { id: 'orders', group: t('Screens'), label: t('Orders'), icon: 'file-text' },
    { id: 'shipping', group: t('Screens'), label: t('Shipping settings'), icon: 'settings' },
    {
      id: '10428',
      group: t('Records'),
      label: t('Order {number}', { number: '10428' }),
      hint: t('On the way'),
    },
  ];
  const results = query.trim()
    ? all.filter(result => normalizeSearch(result.label).includes(normalizeSearch(query)))
    : all;
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <div>
        <GenUXButton text={t('Open search')} onClick={() => setOpen(true)} />
      </div>
      <p role="status">{last && t('Opened: {name}', { name: last })}</p>
      <GenUXCommandSearch
        open={open}
        onOpenChange={setOpen}
        query={query}
        onQueryChange={setQuery}
        results={results}
        onSelect={id => setLast(all.find(result => result.id === id)?.label ?? '')}
      />
    </GenUXFlex>
  );
}

function LoadingExample() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <div>
        <GenUXButton fill="outline" text={t('Open a slow search')} onClick={() => setOpen(true)} />
      </div>
      <GenUXCommandSearch
        open={open}
        onOpenChange={setOpen}
        query={query}
        onQueryChange={setQuery}
        results={[]}
        loading={query !== ''}
        onSelect={() => {}}
      />
    </GenUXFlex>
  );
}

export default function CommandSearchDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="command-search-basic" title={t('Grouped results')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="command-search-loading" title={t('While results load')}>
        <LoadingExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
