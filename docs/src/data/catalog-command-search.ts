import type { ComponentDoc } from './catalog';
export const commandSearchComponent: ComponentDoc = {
  slug: 'command-search',
  title: 'Command search',
  summary: 'Reach any screen or record from one search window.',
  antdComponent: 'Composition: Modal and Input',
  category: 'Navigation',
  sourceUrl: 'https://ant.design/components/modal/',
  whenToUse: [
    'Offer it when an application has many screens or records.',
    'Return only results the person may open.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Grouped results',
      description: 'The arrows move the choice, Enter opens it and Escape closes the window.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXCommandSearch from '../src/react/GenUXCommandSearch';
import type { GenUXCommandResult } from '../src/react/GenUXCommandSearch';
import { normalizeSearch } from '../src/i18n';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-command-search.css';

export default function Example() {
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
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'loading',
      title: 'While results load',
      description: 'The window says that a search is running and keeps the typed text.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXCommandSearch from '../src/react/GenUXCommandSearch';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-command-search.css';

export default function Example() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  return (
    <GenUXProvider appearance="docs">
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <div>
          <GenUXButton
            fill="outline"
            text={t('Open a slow search')}
            onClick={() => setOpen(true)}
          />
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'open',
      type: 'boolean',
      defaultValue: 'Required',
      description: 'Whether the window is open.',
    },
    { property: 'query', type: 'string', defaultValue: 'Required', description: 'The typed text.' },
    {
      property: 'results',
      type: '{ id; group; label; hint?; icon? }[]',
      defaultValue: 'Required',
      description: 'Results the host has filtered; shown in groups as given.',
    },
    {
      property: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Tells that a search is running.',
    },
    {
      property: 'onQueryChange',
      type: '(query: string) => void',
      defaultValue: 'Required',
      description: 'Reports the typed text.',
    },
    {
      property: 'onSelect',
      type: '(id: string) => void',
      defaultValue: 'Required',
      description: 'Reports the opened result.',
    },
    {
      property: 'onOpenChange',
      type: '(open: boolean) => void',
      defaultValue: 'Required',
      description: 'Reports closing. The host also owns the shortcut that opens the window.',
    },
  ],
  accessibility: [
    'Focus stays in the field; the active result is announced from there and focus returns to the opener.',
  ],
  notes: ['Loading, no result and the first view each have their own text.'],
};
