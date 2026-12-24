import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXLine from './GenUXLine';
import GenUXButton from './GenUXButton';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function LineDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [interpolation, setInterpolation] = useState<'linear' | 'step'>('linear');
  const [markers, setMarkers] = useState<'all' | 'selected'>('all');
  const [restored, setRestored] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const week = [t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri'), t('Sat'), t('Sun')];
  const weekdays = week.slice(0, 5);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Line">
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
      <ExamplePreview id="line-orders" title={t('Daily orders')}>
        <div className="genux-line-example">
          <GenUXLine
            interpolation={interpolation}
            markers={markers}
            title={t('Daily orders')}
            description={t('Orders peaked on Thursday. Select a day to read its total.')}
            categories={weekdays}
            categoryLabel={t('Day')}
            series={[{ id: 'orders', label: t('Orders'), values: [62, 84, 73, 112, 98] }]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="line-channels" title={t('Channel comparison')}>
        <div className="genux-line-example">
          <GenUXLine
            interpolation={interpolation}
            markers={markers}
            title={t('Orders by channel')}
            description={t('The app led on weekdays. Website orders overtook it on Saturday.')}
            categories={week}
            categoryLabel={t('Day')}
            series={[
              {
                id: 'app',
                label: t('Mobile app'),
                values: [1248, 1380, 1150, 1520, 1610, 1330, 1120],
              },
              { id: 'web', label: t('Website'), values: [920, 1120, 940, 1190, 1420, 1570, 1490] },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="line-gaps" title={t('Gaps and negative values')}>
        <div className="genux-line-example">
          <GenUXLine
            interpolation={interpolation}
            markers={markers}
            title={t('Daily change in stock')}
            description={t(
              restored
                ? 'Wednesday added five units. Thursday had no change.'
                : 'Wednesday was not recorded. Stock fell on Tuesday and was unchanged on Thursday.',
            )}
            categoryLabel={t('Day')}
            categories={weekdays}
            series={[
              { id: 'stock', label: t('Units'), values: [14, -6, restored ? 5 : null, 0, 9] },
            ]}
          />
          <GenUXButton
            fill="outline"
            size="sm"
            text={t(restored ? 'Remove Wednesday value' : 'Restore missing value')}
            onClick={() => setRestored(!restored)}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="line-empty" title={t('Empty data and zero')}>
        <div className="genux-line-example">
          <GenUXLine
            interpolation={interpolation}
            markers={markers}
            title={t('Returned items')}
            description={t(
              loaded
                ? 'No items were returned on any of the three days.'
                : 'Return counts have not arrived for this period.',
            )}
            categoryLabel={t('Day')}
            categories={loaded ? week.slice(0, 3) : []}
            series={loaded ? [{ id: 'items', label: t('Items returned'), values: [0, 0, 0] }] : []}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(loaded ? 'Clear values' : 'Load zero values')}
            onClick={() => setLoaded(!loaded)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
