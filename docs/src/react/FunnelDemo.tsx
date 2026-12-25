import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXFunnel, { type GenUXFunnelStage } from './GenUXFunnel';
import { useI18n } from './useI18n';

export default function FunnelDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [depth, setDepth] = useState<5 | 3>(5);
  const stages: readonly GenUXFunnelStage[] = [
    { id: 'visits', label: t('Opened the collection'), value: 4200 },
    { id: 'search', label: t('Searched a section'), value: 2640 },
    { id: 'open', label: t('Opened a record'), value: 1180 },
    { id: 'review', label: t('Started a review'), value: 460 },
    { id: 'decision', label: t('Recorded a decision'), value: 215 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Funnel">
        <ExampleChoice
          label="Stages"
          value={depth}
          onChange={setDepth}
          options={[
            [5, 'Five stages'],
            [3, 'First three stages'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="funnel-review" title={t('Where people stop')}>
        <div className="genux-share-example">
          <GenUXFunnel
            title={t('Review funnel')}
            description={t('How many people reach each stage of a collection review.')}
            stages={stages.slice(0, depth)}
            stageLabel={t('People')}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="funnel-empty" title={t('No observations')}>
        <div className="genux-share-example">
          <GenUXFunnel
            title={t('Review funnel')}
            description={t('How many people reach each stage of a collection review.')}
            stages={[]}
            emptyText={t('No stage has been measured yet.')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
