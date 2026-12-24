import GenUXProvider from './GenUXProvider';
import GenUXScatter from './GenUXScatter';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function ScatterDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="scatter-stores" title={t('Store traffic and orders')}>
        <div className="genux-line-example">
          <GenUXScatter
            title={t('Store traffic and orders')}
            description={t('The east store had the most orders.')}
            pointLabel={t('Store')}
            xLabel={t('Visits')}
            yLabel={t('Orders')}
            points={[
              { label: t('North'), x: 100, y: 8 },
              { label: t('South'), x: 120, y: 15 },
              { label: t('East'), x: 180, y: 24 },
              { label: t('West'), x: 200, y: 18 },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="scatter-overlap" title={t('Overlapping measurements')}>
        <div className="genux-line-example">
          <GenUXScatter
            title={t('Overlapping measurements')}
            description={t('A and B share the same two measurements.')}
            pointLabel={t('Batch')}
            xLabel={t('Items')}
            yLabel={t('Packing time (min)')}
            points={[
              { label: 'A', x: 3, y: 4 },
              { label: 'B', x: 3, y: 4 },
              { label: 'C', x: 5, y: 7 },
            ]}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
