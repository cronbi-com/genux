import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXDualAxes from './GenUXDualAxes';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function DualAxesDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [interpolation, setInterpolation] = useState<'linear' | 'step'>('linear');
  const [markers, setMarkers] = useState<'all' | 'selected'>('all');

  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="DualAxes">
        <ExampleChoice
          label="Line interpolation"
          value={interpolation}
          onChange={setInterpolation}
          options={[
            ['linear', 'Straight segments'],
            ['step', 'Steps between values'],
          ]}
        />
        <ExampleChoice
          label="Point markers"
          value={markers}
          onChange={setMarkers}
          options={[
            ['all', 'All points'],
            ['selected', 'Selected and isolated'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="dual-axes-conversion" title={t('Orders and conversion')}>
        <div className="genux-line-example">
          <GenUXDualAxes
            interpolation={interpolation}
            markers={markers}
            title={t('Orders and conversion')}
            description={t('Orders peaked on Thursday. Conversion was highest on Friday.')}
            categoryLabel={t('Day')}
            categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
            columns={{ id: 'total', label: t('Orders'), values: [120, 180, 145, 200, 165] }}
            line={{ id: 'rate', label: t('Conversion (%)'), values: [1.5, 2.5, 2, 3, 4] }}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="dual-axes-returns" title={t('Returns and return rate')}>
        <div className="genux-line-example">
          <GenUXDualAxes
            interpolation={interpolation}
            markers={markers}
            title={t('Returns and return rate')}
            description={t('Wednesday has a count but no rate. Friday has only a rate.')}
            categoryLabel={t('Day')}
            categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
            columns={{ id: 'total', label: t('Items returned'), values: [8, 16, 12, 15, null] }}
            line={{ id: 'rate', label: t('Return rate (%)'), values: [3, 4, null, 5, 3.5] }}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
