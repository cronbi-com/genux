import type { ComponentDoc } from './catalog';
export const transferComponent: ComponentDoc = {
  slug: 'transfer',
  title: 'Transfer',
  summary:
    'Move items between an available and a chosen list with named actions, a readable count and no hidden selection state.',
  antdComponent: 'Transfer',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/transfer/',
  whenToUse: [
    'When people assemble a subset from a longer list and need to see both sides at once.',
    'When the order of the chosen items does not matter; use a reorderable list when it does.',
    'Use Select with multiple mode for a short set that fits inside one field.',
  ],
  examples: [
    {
      id: 'sections',
      title: 'Choose the visible sections',
      description:
        'The chosen keys are the only value the host owns. Checking an item is transient: it never leaves the component, and an unavailable item can be neither checked nor moved.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTransfer, { type GenUXTransferItem } from '../src/react/GenUXTransfer';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-transfer.css';

export default function Example({ searchable = false }: { searchable?: boolean } = {}) {
  const { t } = useI18n();
  const [chosen, setChosen] = useState<readonly string[]>(['reviews']);
  const sections: readonly GenUXTransferItem[] = [
    { key: 'overview', label: t('Overview'), detail: t('Summary of the collection') },
    { key: 'reviews', label: t('Reviews'), detail: t('Open design reviews') },
    { key: 'releases', label: t('Releases'), detail: t('Published versions') },
    { key: 'billing', label: t('Billing'), detail: t('Not available yet'), disabled: true },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-transfer-example">
        <GenUXTransfer
          label={t('Visible sections')}
          items={sections}
          value={chosen}
          onChange={setChosen}
          availableTitle={t('Hidden sections')}
          chosenTitle={t('Visible sections')}
          searchable={searchable}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'one-way',
      title: 'Collect items one way',
      description:
        'One-way transfer removes the move-back action and gives every chosen item its own remove action, so a collected item is still reversible without a second list selection.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTransfer, { type GenUXTransferItem } from '../src/react/GenUXTransfer';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-transfer.css';

export default function Example() {
  const { t } = useI18n();
  const [chosen, setChosen] = useState<readonly string[]>([]);
  const sections: readonly GenUXTransferItem[] = [
    { key: 'overview', label: t('Overview') },
    { key: 'reviews', label: t('Reviews') },
    { key: 'releases', label: t('Releases') },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-transfer-example">
        <GenUXTransfer
          oneWay
          label={t('Report contents')}
          items={sections}
          value={chosen}
          onChange={setChosen}
          availableTitle={t('Available sections')}
          chosenTitle={t('In the report')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'unavailable',
      title: 'Unavailable items and lists',
      description:
        'A disabled pair of lists stays readable and keeps its count; nothing can be moved. Individual items can also be unavailable while the rest of the list works.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTransfer, { type GenUXTransferItem } from '../src/react/GenUXTransfer';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-transfer.css';

export default function Example() {
  const { t } = useI18n();
  const sections: readonly GenUXTransferItem[] = [
    { key: 'overview', label: t('Overview') },
    { key: 'reviews', label: t('Reviews') },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-transfer-example">
        <GenUXTransfer
          disabled
          label={t('Locked sections')}
          items={sections}
          value={['reviews']}
          onChange={() => {}}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXTransfer wraps installed native Ant Design Transfer. Native checking, searching and moving stay intact; GenUX owns the accessible group name, the named move actions, the serializable item model and the announced count.',
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description:
        'Names the pair of lists as one group, so the two list titles are read in context.',
    },
    {
      property: 'items',
      type: 'readonly GenUXTransferItem[]',
      defaultValue: 'Required',
      description:
        'Stable unique keys, a readable label, an optional detail line and a disabled state. Both lists are rendered from this one collection.',
    },
    {
      property: 'value / onChange',
      type: 'readonly string[] / (keys: readonly string[]) => void',
      defaultValue: 'Required',
      description:
        'The keys on the chosen side, updated immediately after a move. Keys that no longer exist in items are ignored rather than reported back.',
    },
    {
      property: 'availableTitle / chosenTitle',
      type: 'string / string',
      defaultValue: 'Localized text',
      description: 'Headings of the two lists. Each heading also carries its own count.',
    },
    {
      property: 'searchable',
      type: 'boolean',
      defaultValue: 'false',
      description:
        'Local search inside each list over the label and the detail line, without case or accent sensitivity.',
    },
    {
      property: 'oneWay',
      type: 'boolean',
      defaultValue: 'false',
      description:
        'Removes the move-back action and gives each chosen item its own remove action instead.',
    },
    {
      property: 'disabled',
      type: 'boolean',
      defaultValue: 'ConfigProvider value or false',
      description: 'Disables checking and moving while both lists and the count stay readable.',
    },
  ],
  nativeApi: [
    {
      property: 'dataSource / targetKeys / onChange',
      type: 'RecordType[] / Key[] / (keys, direction, moved) => void',
      defaultValue: 'Mapped from items',
      description:
        'Native list data and the controlled chosen side. GenUX reports only the resulting keys; the direction and the moved keys stay inside the component.',
    },
    {
      property: 'actions',
      type: 'ReactNode[]',
      defaultValue: 'Named actions',
      description:
        'Content of the two move buttons. GenUX supplies readable action names so the buttons are never unnamed arrows.',
    },
    {
      property: 'showSearch / filterOption',
      type: 'boolean | object / (input, item, direction) => boolean',
      defaultValue: 'false / GenUX matcher',
      description:
        'Native per-list search with a GenUX matcher over the normalized label and detail text.',
    },
    {
      property: 'locale / titles / oneWay',
      type: 'Partial<TransferLocale> / ReactNode[] / boolean',
      defaultValue: 'Localized / localized / false',
      description:
        'Every native string, including the select-all, remove and empty-list labels, comes from the shared dictionary in both languages.',
    },
  ],
  accessibility: [
    'The pair of lists is one named group; each list keeps its own heading and count, and the chosen total is announced politely.',
    'The move actions carry readable names rather than arrow glyphs alone, and they stay at least 32 px while their labels wrap.',
    'List rows keep a 48 px target. An unavailable item is explained in text, not by colour alone.',
    'Every native string is translated, so the select-all, remove and empty-list text is never left in English inside a Turkish page.',
  ],
  notes: [
    'Examples use local data. Nothing is published, assigned or requested; a move lives only in the host state.',
    'The lists stack in a narrow container and form a row when space allows, so the pair never forces the page to scroll sideways.',
    'Only this documentation route loads the Transfer stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
