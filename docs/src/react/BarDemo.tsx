import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import GenUXBar from './GenUXBar';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function BarDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [comparison, setComparison] = useState<'current' | 'both'>('current');
  const [thickness, setThickness] = useState<14 | 8 | 18>(14);
  const [sorted, setSorted] = useState(false);
  const records = [
    { category: t('Home'), count: 175, previous: 163 },
    { category: t('Electronics'), count: 260, previous: 240 },
    { category: t('Office'), count: 108, previous: 121 },
    { category: t('Sports'), count: 215, previous: 205 },
  ];
  if (sorted) records.sort((a, b) => b.count - a.count);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Bar">
        <ExampleChoice
          label="Order periods"
          value={comparison}
          onChange={setComparison}
          options={[
            ['current', 'This week'],
            ['both', 'Compare two weeks'],
          ]}
        />
        <ExampleChoice
          label="Bar thickness (px)"
          value={thickness}
          onChange={setThickness}
          options={[
            [14, '14'],
            [8, '8'],
            [18, '18'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="bar-categories" title={t('Orders by category')}>
        <div className="genux-line-example">
          <GenUXBar
            thickness={thickness}
            title={t('Orders by category')}
            description={t('Electronics leads with 260 orders.')}
            categoryLabel={t('Category')}
            categories={records.map(row => row.category)}
            compareWith={
              comparison === 'both'
                ? {
                    id: 'previous',
                    label: t('Previous week'),
                    values: records.map(row => row.previous),
                  }
                : undefined
            }
            series={{
              id: 'total',
              label: t(comparison === 'both' ? 'This week' : 'Orders'),
              values: records.map(row => row.count),
            }}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(sorted ? 'Restore original order' : 'Sort by orders')}
            onClick={() => setSorted(!sorted)}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="bar-balance" title={t('Stock changes by warehouse')}>
        <div className="genux-line-example">
          <GenUXBar
            thickness={thickness}
            title={t('Stock changes by warehouse')}
            description={t('The east warehouse was unchanged. The west warehouse did not report.')}
            categoryLabel={t('Warehouse')}
            categories={[t('North'), t('South'), t('East'), t('West')]}
            series={{ id: 'total', label: t('Stock change'), values: [24, -12, 0, null] }}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
