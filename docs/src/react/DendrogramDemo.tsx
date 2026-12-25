import ExamplePreview from './ExamplePreview';
import GenUXDendrogram from './GenUXDendrogram';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function DendrogramExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="dendrogram-customers"
        eyebrow={t('01 · Groups')}
        title={t('Groups that split')}
        text={t('Every split makes smaller groups, and all last items end on one line.')}
      >
        <ExamplePreview id="dendrogram-customers" title={t('Groups that split')}>
          <GenUXDendrogram
            title={t('Customers by habit')}
            description={t('Customers who buy in a similar way stand close together.')}
            data={{
              id: 'all',
              label: t('All customers'),
              children: [
                {
                  id: 'often',
                  label: t('Buy often'),
                  children: [
                    { id: 'weekly', label: t('Every week') },
                    { id: 'monthly', label: t('Every month') },
                  ],
                },
                {
                  id: 'rare',
                  label: t('Buy rarely'),
                  children: [
                    { id: 'season', label: t('Only in season') },
                    { id: 'gift', label: t('Only gifts') },
                    { id: 'once', label: t('Only once') },
                  ],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="dendrogram-products"
        eyebrow={t('02 · Details')}
        title={t('Groups with a number')}
        text={t('A short line below the name holds the size of a group.')}
      >
        <ExamplePreview id="dendrogram-products" title={t('Groups with a number')}>
          <GenUXDendrogram
            title={t('Products by season')}
            data={{
              id: 'products',
              label: t('Products'),
              detail: t('96 products'),
              children: [
                {
                  id: 'summer',
                  label: t('Summer'),
                  detail: t('40 products'),
                  children: [
                    { id: 'garden', label: t('Garden'), detail: t('25 products') },
                    { id: 'beach', label: t('Beach'), detail: t('15 products') },
                  ],
                },
                {
                  id: 'winter',
                  label: t('Winter'),
                  detail: t('56 products'),
                  children: [
                    { id: 'heating', label: t('Heating'), detail: t('30 products') },
                    { id: 'clothes', label: t('Clothes'), detail: t('26 products') },
                  ],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function DendrogramDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <DendrogramExamples />
    </GraphPage>
  );
}
