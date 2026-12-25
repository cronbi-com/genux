import { useState } from 'react';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXWatermark from './GenUXWatermark';
import { useI18n } from './useI18n';

export default function WatermarkDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [density, setDensity] = useState<120 | 80 | 180>(120);
  const [angle, setAngle] = useState<-22 | 0 | -45>(-22);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Watermark">
        <ExampleChoice
          label="Repeat spacing (px)"
          value={density}
          onChange={setDensity}
          options={[
            [120, '120'],
            [80, '80'],
            [180, '180'],
          ]}
        />
        <ExampleChoice
          label="Angle"
          value={angle}
          onChange={setAngle}
          options={[
            [-22, 'Gentle slope'],
            [0, 'Horizontal'],
            [-45, 'Steep slope'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="watermark-draft" title={t('Mark a draft')}>
        <div className="genux-watermark-example">
          <GenUXWatermark
            lines={[t('Draft'), t('Do not distribute')]}
            note={t('This record is a draft and must not be distributed.')}
            gap={[density, density]}
            rotate={angle}
          >
            <article className="genux-watermark-card">
              <h3>{t('Collection review')}</h3>
              <p>{t('Three sections are waiting for a decision before this record is shared.')}</p>
            </article>
          </GenUXWatermark>
        </div>
      </ExamplePreview>
      <ExamplePreview id="watermark-owner" title={t('Mark the owner of a copy')}>
        <div className="genux-watermark-example">
          <GenUXWatermark
            lines={[t('GenUX Studio'), t('Sample copy')]}
            note={t('This copy is traceable to GenUX Studio.')}
          >
            <article className="genux-watermark-card">
              <h3>{t('Release notes')}</h3>
              <p>{t('A shared copy keeps its origin visible on screen and in a printout.')}</p>
            </article>
          </GenUXWatermark>
        </div>
      </ExamplePreview>
      <ExamplePreview id="watermark-none" title={t('No watermark')}>
        <div className="genux-watermark-example">
          <GenUXWatermark lines={[]} note={t('This record is published.')}>
            <article className="genux-watermark-card">
              <h3>{t('Published record')}</h3>
              <p>{t('An empty mark paints nothing and says so, instead of a blank overlay.')}</p>
            </article>
          </GenUXWatermark>
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
