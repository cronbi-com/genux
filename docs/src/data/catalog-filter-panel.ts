import type { ComponentDoc } from './catalog';
export const filterPanelComponent: ComponentDoc = {
  slug: 'filter-panel',
  title: 'Filter panel',
  summary: 'Narrow a product list by category, price and features.',
  antdComponent: 'Composition: Collapse, Checkbox, Radio, Slider, Tree and Drawer',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/collapse/',
  whenToUse: [
    'Place it beside a product list, or in a drawer on a phone.',
    'Search and count in the host; the panel only reports the choice.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Every kind of section',
      description:
        'Checks, one choice, a price range and a category tree, with the chosen filters on top.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFilterPanel from '../src/react/GenUXFilterPanel';
import type { GenUXFilterSection } from '../src/react/GenUXFilterPanel';
import type { GenUXFilterValue } from '../src/react/GenUXFilterPanel';
import '../src/styles/genux-flex.css';
import '../src/styles/slider.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-tree.css';
import '../src/styles/genux-filter-panel.css';

export default function Example() {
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
    <GenUXProvider appearance="docs">
      <GenUXFilterPanel
        sections={sections}
        value={value}
        onChange={setValue}
        onClear={() => setValue({})}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'drawer',
      title: 'In a drawer',
      description: 'The same content opens over the page on a phone.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXFilterPanel from '../src/react/GenUXFilterPanel';
import type { GenUXFilterValue } from '../src/react/GenUXFilterPanel';
import '../src/styles/genux-flex.css';
import '../src/styles/slider.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-selection-variants.css';
import '../src/styles/genux-tree.css';
import '../src/styles/genux-filter-panel.css';

export default function Example() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<GenUXFilterValue>({});
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'sections',
      type: 'GenUXFilterSection[]',
      defaultValue: 'Required',
      description: 'Sections of kind checks, radio, range or tree, with options or limits.',
    },
    {
      property: 'value',
      type: 'Record<string, string[] | { min?; max? }>',
      defaultValue: 'Required',
      description: 'Chosen ids or a range by section id.',
    },
    {
      property: 'onChange',
      type: '(value) => void',
      defaultValue: 'Required',
      description: 'Reports the next choice. A wrong range is not reported.',
    },
    {
      property: 'onClear',
      type: '() => void',
      defaultValue: 'Required',
      description: 'Runs from the button that clears everything.',
    },
    {
      property: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Tells that the counts are being refreshed; choices stay usable.',
    },
    {
      property: 'open',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Whether the drawer is open.',
    },
    {
      property: 'onOpenChange',
      type: '(open: boolean) => void',
      defaultValue: 'undefined',
      description: 'Moves the content into a drawer and reports closing.',
    },
  ],
  accessibility: [
    'Counts change in place, so an open section, the choice and the focus stay where they are.',
  ],
  notes: ['A chosen option stays visible even when the list is shortened.'],
};
