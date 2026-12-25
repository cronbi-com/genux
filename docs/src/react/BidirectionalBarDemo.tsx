import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXBidirectionalBar, { type GenUXBidirectionalRow } from './GenUXBidirectionalBar';
import { useI18n } from './useI18n';

export default function BidirectionalBarDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [scope, setScope] = useState<'quarter' | 'year'>('quarter');
  const quarter: readonly GenUXBidirectionalRow[] = [
    { id: 'design', label: t('Design'), value: 128, counterValue: 96 },
    { id: 'engineering', label: t('Engineering'), value: 164, counterValue: 182 },
    { id: 'content', label: t('Content'), value: 72, counterValue: 72 },
  ];
  const year: readonly GenUXBidirectionalRow[] = [
    { id: 'design', label: t('Design'), value: 512, counterValue: 468 },
    { id: 'engineering', label: t('Engineering'), value: 640, counterValue: 702 },
    { id: 'content', label: t('Content'), value: 288, counterValue: 301 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="BidirectionalBar">
        <ExampleChoice
          label="Period"
          value={scope}
          onChange={setScope}
          options={[
            ['quarter', 'This quarter'],
            ['year', 'This year'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="bidirectional-bar-teams" title={t('Opened against closed')}>
        <div className="genux-share-example">
          <GenUXBidirectionalBar
            title={t('Reviews opened and closed')}
            description={t('Both sides share one scale, so the comparison stays honest.')}
            rows={scope === 'quarter' ? quarter : year}
            leftLabel={t('Opened')}
            rightLabel={t('Closed')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
