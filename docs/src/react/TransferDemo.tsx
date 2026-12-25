import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXTransfer, { type GenUXTransferItem } from './GenUXTransfer';
import { useI18n } from './useI18n';

export default function TransferDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [chosen, setChosen] = useState<readonly string[]>(['reviews']);
  const [oneWayKeys, setOneWayKeys] = useState<readonly string[]>([]);
  const [search, setSearch] = useState<'on' | 'off'>('off');
  const [direction, setDirection] = useState<'both' | 'one'>('both');
  const sections: readonly GenUXTransferItem[] = [
    { key: 'overview', label: t('Overview'), detail: t('Summary of the collection') },
    { key: 'reviews', label: t('Reviews'), detail: t('Open design reviews') },
    { key: 'releases', label: t('Releases'), detail: t('Published versions') },
    { key: 'archive', label: t('Archive'), detail: t('Read-only records') },
    { key: 'billing', label: t('Billing'), detail: t('Not available yet'), disabled: true },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Transfer">
        <ExampleChoice
          label="Search"
          value={search}
          onChange={setSearch}
          options={[
            ['off', 'Browse both lists'],
            ['on', 'Search inside each list'],
          ]}
        />
        <ExampleChoice
          label="Direction"
          value={direction}
          onChange={setDirection}
          options={[
            ['both', 'Move in both directions'],
            ['one', 'Move one way only'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="transfer-sections" title={t('Choose the visible sections')}>
        <div className="genux-transfer-example">
          <GenUXTransfer
            label={t('Visible sections')}
            items={sections}
            value={chosen}
            onChange={setChosen}
            availableTitle={t('Hidden sections')}
            chosenTitle={t('Visible sections')}
            searchable={search === 'on'}
            oneWay={direction === 'one'}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="transfer-one-way" title={t('Collect items one way')}>
        <div className="genux-transfer-example">
          <GenUXTransfer
            oneWay
            label={t('Report contents')}
            items={sections}
            value={oneWayKeys}
            onChange={setOneWayKeys}
            availableTitle={t('Available sections')}
            chosenTitle={t('In the report')}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="transfer-unavailable" title={t('Unavailable items and lists')}>
        <div className="genux-transfer-example">
          <GenUXTransfer
            disabled
            label={t('Locked sections')}
            items={sections}
            value={['reviews']}
            onChange={() => {}}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
