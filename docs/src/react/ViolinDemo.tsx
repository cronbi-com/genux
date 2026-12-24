import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXViolin from './GenUXViolin';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function ViolinDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [samples, setSamples] = useState<'hide' | 'show'>('hide');
  const [bandwidth, setBandwidth] = useState<1 | 0.5 | 2>(1);

  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Violin">
        <ExampleChoice
          label="Individual measurements"
          value={samples}
          onChange={setSamples}
          options={[
            ['hide', 'Hidden'],
            ['show', 'Visible'],
          ]}
        />
        <ExampleChoice
          label="Density bandwidth"
          value={bandwidth}
          onChange={setBandwidth}
          options={[
            [1, 'Scott'],
            [0.5, 'Half'],
            [2, 'Double'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="violin-duration" title={t('Time at checkout')}>
        <div className="genux-line-example">
          <GenUXViolin
            showSamples={samples === 'show'}
            bandwidth={bandwidth}
            title={t('Time at checkout')}
            description={t('The second group has a higher median checkout time.')}
            unit={t('Seconds')}
            groups={[
              { label: t('Mobile app'), values: [12, 13, 14, 14, 14, 15, 16, 17, 20, 22] },
              { label: t('Website'), values: [14, 15, 16, 19, 20, 21, 21, 22] },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="violin-constant" title={t('Identical durations')}>
        <div className="genux-line-example">
          <GenUXViolin
            showSamples={samples === 'show'}
            bandwidth={bandwidth}
            title={t('Identical durations')}
            description={t('Each of the three orders took six minutes.')}
            unit={t('Minutes')}
            groups={[{ label: t('North'), values: [6, 6, 6] }]}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
