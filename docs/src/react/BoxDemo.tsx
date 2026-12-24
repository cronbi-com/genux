import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXBox from './GenUXBox';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function BoxDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [samples, setSamples] = useState<'hide' | 'show'>('hide');

  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Box">
        <ExampleChoice
          label="Individual measurements"
          value={samples}
          onChange={setSamples}
          options={[
            ['hide', 'Hidden'],
            ['show', 'Visible'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="box-fulfilment" title={t('Order preparation times')}>
        <div className="genux-line-example">
          <GenUXBox
            showSamples={samples === 'show'}
            title={t('Order preparation times')}
            description={t('One order in the north took 20 minutes. The median was four minutes.')}
            unit={t('Minutes')}
            groups={[
              { label: t('North'), values: [2, 3, 3, 4, 4, 5, 5, 5, 20] },
              { label: t('South'), values: [3, 4, 5, 6, 7, 9] },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="box-quartiles" title={t('Dispatch delays')}>
        <div className="genux-line-example">
          <GenUXBox
            showSamples={samples === 'show'}
            title={t('Dispatch delays')}
            description={t('The middle two delays are 4 and 6 minutes. The median is 5.')}
            unit={t('Minutes')}
            groups={[{ label: t('North'), values: [2, 4, 6, 8] }]}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
