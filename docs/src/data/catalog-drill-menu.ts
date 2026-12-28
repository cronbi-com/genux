import type { ComponentDoc } from './catalog';
export const drillMenuComponent: ComponentDoc = {
  slug: 'drill-menu',
  title: 'Drill menu',
  summary: 'Walk down a category tree one level at a time.',
  antdComponent: 'Composition: Drawer and Menu',
  category: 'Navigation',
  sourceUrl: 'https://ant.design/components/drawer/',
  whenToUse: [
    'Use it on a phone for categories with several levels.',
    'Use the mega menu on a wide screen.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Three levels',
      description: 'Every category starts with a row for all of it, and Back climbs one level.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXDrillMenu from '../src/react/GenUXDrillMenu';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-badge.css';
import '../src/styles/genux-menu.css';
import '../src/styles/genux-drill-menu.css';

export default function Example() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('');
  const items = [
    {
      id: 'home',
      label: t('Home and garden'),
      children: [
        {
          id: 'kitchen',
          label: t('Kitchen'),
          children: [
            { id: 'bottles', label: t('Bottles') },
            { id: 'pans', label: t('Pans') },
          ],
        },
        { id: 'garden', label: t('Garden') },
      ],
    },
    { id: 'office', label: t('Office supplies') },
  ];
  return (
    <GenUXProvider appearance="docs">
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <div>
          <GenUXButton text={t('All categories')} onClick={() => setOpen(true)} />
        </div>
        <p role="status">{chosen && t('Chosen: {name}', { name: chosen })}</p>
        <GenUXDrillMenu
          open={open}
          onOpenChange={setOpen}
          title={t('Categories')}
          items={items}
          onSelect={setChosen}
        />
      </GenUXFlex>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'loading',
      title: 'While categories load',
      description: 'Placeholders keep the room of the list.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXDrillMenu from '../src/react/GenUXDrillMenu';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-badge.css';
import '../src/styles/genux-menu.css';
import '../src/styles/genux-drill-menu.css';

export default function Example() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <GenUXProvider appearance="docs">
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <div>
          <GenUXButton
            fill="outline"
            text={t('Open while loading')}
            onClick={() => setOpen(true)}
          />
        </div>
        <GenUXDrillMenu
          open={open}
          onOpenChange={setOpen}
          loading
          title={t('Categories')}
          items={[]}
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
      description: 'Whether the drawer is open.',
    },
    {
      property: 'items',
      type: '{ id; label; children? }[]',
      defaultValue: 'Required',
      description: 'The category tree.',
    },
    {
      property: 'title',
      type: 'string',
      defaultValue: 'Required',
      description: 'Heading of the first level.',
    },
    {
      property: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Shows placeholders instead of the list.',
    },
    {
      property: 'onSelect',
      type: '(id: string) => void',
      defaultValue: 'Required',
      description: 'Reports a last level, or a whole category from its first row.',
    },
    {
      property: 'onOpenChange',
      type: '(open: boolean) => void',
      defaultValue: 'Required',
      description: 'Reports opening and closing.',
    },
  ],
  accessibility: ['After every step the focus moves to the heading of the new level.'],
  notes: ['The next opening starts again from the first level.'],
};
