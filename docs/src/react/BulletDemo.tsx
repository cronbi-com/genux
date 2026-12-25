import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXBullet, { type GenUXBulletMeasure } from './GenUXBullet';
import { useI18n } from './useI18n';

export default function BulletDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [showBands, setShowBands] = useState<'on' | 'off'>('on');
  const measures: readonly GenUXBulletMeasure[] = [
    { id: 'reviews', label: t('Reviews finished'), value: 184, target: 200 },
    { id: 'decisions', label: t('Decisions recorded'), value: 212, target: 180 },
    { id: 'archived', label: t('Records archived'), value: 96, target: 150 },
  ];
  const bands = [
    { label: t('Behind'), upTo: 120 },
    { label: t('On track'), upTo: 190 },
    { label: t('Ahead'), upTo: 240 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Bullet">
        <ExampleChoice
          label="Qualitative bands"
          value={showBands}
          onChange={setShowBands}
          options={[
            ['on', 'Show the bands'],
            ['off', 'Hide the bands'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="bullet-targets" title={t('Against the target')}>
        <div className="genux-share-example">
          <GenUXBullet
            title={t('This quarter against its targets')}
            description={t('What happened, what was aimed at, and the gap between them.')}
            measures={measures}
            bands={showBands === 'on' ? bands : undefined}
            valueLabel={t('Done')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
