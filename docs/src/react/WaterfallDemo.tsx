import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXWaterfall, { type GenUXWaterfallStep } from './GenUXWaterfall';
import { useI18n } from './useI18n';

export default function WaterfallDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [start, setStart] = useState<0 | 120>(0);
  const steps: readonly GenUXWaterfallStep[] = [
    { id: 'opened', label: t('Opened records'), value: 420 },
    { id: 'merged', label: t('Merged duplicates'), value: -86 },
    { id: 'archived', label: t('Archived'), value: -140 },
    { id: 'restored', label: t('Restored from the archive'), value: 32 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Waterfall">
        <ExampleChoice
          label="Opening balance"
          value={start}
          onChange={setStart}
          options={[
            [0, 'Start from zero'],
            [120, 'Start from 120 records'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="waterfall-records" title={t('How the total was reached')}>
        <div className="genux-share-example">
          <GenUXWaterfall
            title={t('Record count this quarter')}
            description={t('Every rise and fall between the opening and the closing total.')}
            steps={steps}
            start={start}
            stepLabel={t('Change')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
