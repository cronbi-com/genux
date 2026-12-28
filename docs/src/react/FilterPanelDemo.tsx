import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFilterPanel from './GenUXFilterPanel';
import GenUXFlex from './GenUXFlex';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import type { GenUXFilterSection } from './GenUXFilterPanel';
import type { GenUXFilterValue } from './GenUXFilterPanel';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [value, setValue] = useState<GenUXFilterValue>({ color: ['blue'] });
  const sections: GenUXFilterSection[] = [
    {
      id: 'category',
      label: t('Category'),
      kind: 'tree',
      options: [
        {
          id: 'home',
          label: t('Home and garden'),
          children: [
            { id: 'bottles', label: t('Bottles'), count: 24 },
            { id: 'pans', label: t('Pans'), count: 18 },
          ],
        },
      ],
    },
    {
      id: 'color',
      label: t('Color'),
      kind: 'checks',
      searchable: true,
      options: [
        { id: 'blue', label: t('Blue'), count: 12 },
        { id: 'red', label: t('Red'), count: 9 },
        { id: 'green', label: t('Green'), count: 7 },
        { id: 'black', label: t('Black'), count: 31 },
        { id: 'white', label: t('White'), count: 28 },
        { id: 'yellow', label: t('Yellow'), count: 3 },
        { id: 'gray', label: t('Gray'), count: 0, disabled: true },
      ],
    },
    { id: 'price', label: t('Price'), kind: 'range', min: 0, max: 1000, step: 10, unit: 'TRY' },
    {
      id: 'delivery',
      label: t('Delivery'),
      kind: 'radio',
      options: [
        { id: 'today', label: t('Today') },
        { id: 'week', label: t('This week') },
      ],
    },
  ];
  return (
    <GenUXFilterPanel
      sections={sections}
      value={value}
      onChange={setValue}
      onClear={() => setValue({})}
    />
  );
}

function DrawerExample() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<GenUXFilterValue>({});
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <div>
        <GenUXButton fill="outline" text={t('Filters')} onClick={() => setOpen(true)} />
      </div>
      <GenUXFilterPanel
        open={open}
        onOpenChange={setOpen}
        value={value}
        onChange={setValue}
        onClear={() => setValue({})}
        sections={[
          {
            id: 'delivery',
            label: t('Delivery'),
            kind: 'radio',
            options: [
              { id: 'today', label: t('Today'), count: 14 },
              { id: 'week', label: t('This week'), count: 52 },
            ],
          },
        ]}
      />
    </GenUXFlex>
  );
}

export default function FilterPanelDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="filter-panel-basic" title={t('Every kind of section')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="filter-panel-drawer" title={t('In a drawer')}>
        <DrawerExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
