import { useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import GenUXBar from './GenUXBar';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function BarDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [sorted, setSorted] = useState(false);
  const records = [
    { category: t('Home'), count: 175 },
    { category: t('Electronics'), count: 260 },
    { category: t('Office'), count: 108 },
    { category: t('Sports'), count: 215 },
  ];
  if (sorted) records.sort((a, b) => b.count - a.count);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="bar-categories" title={t('Orders by category')}>
        <div className="genux-line-example">
          <GenUXBar
            title={t('Orders by category')}
            description={t('Electronics leads with 260 orders.')}
            categoryLabel={t('Category')}
            categories={records.map(row => row.category)}
            series={{ id: 'total', label: t('Orders'), values: records.map(row => row.count) }}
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
