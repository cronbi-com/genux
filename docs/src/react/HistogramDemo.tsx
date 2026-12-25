import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import { usePreviewContext } from './PreviewContext';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import GenUXHistogram from './GenUXHistogram';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function HistogramDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const standalone = usePreviewContext() !== null || !documentation;
  const [bins, setBins] = useState(4);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Histogram">
        <ExampleChoice
          label="Delivery intervals"
          value={bins}
          onChange={setBins}
          options={[
            [4, '4'],
            [2, '2'],
            [5, '5'],
            [8, '8'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="histogram-delivery" title={t('Delivery times')}>
        <div className="genux-line-example">
          <GenUXHistogram
            title={t('Delivery times')}
            description={t('Seven deliveries took between zero and forty minutes.')}
            label={t('Minutes')}
            values={[0, 5, 10, 15, 19, 30, 40]}
            bins={bins}
          />
          {standalone && (
            <GenUXButton
              size="sm"
              fill="outline"
              text={t(bins === 4 ? 'Use two intervals' : 'Use four intervals')}
              onClick={() => setBins(bins === 4 ? 2 : 4)}
            />
          )}
        </div>
      </ExamplePreview>
      <ExamplePreview id="histogram-fixed" title={t('Equal package weights')}>
        <div className="genux-line-example">
          <GenUXHistogram
            title={t('Equal package weights')}
            description={t('All four packages weigh 2 kg.')}
            label={t('Weight (kg)')}
            values={[2, 2, 2, 2]}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
