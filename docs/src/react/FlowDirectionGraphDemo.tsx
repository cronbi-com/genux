import ExamplePreview from './ExamplePreview';
import GenUXFlowDirectionGraph from './GenUXFlowDirectionGraph';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function FlowDirectionGraphExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="flow-direction-graph-visits"
        eyebrow={t('01 · Where people go')}
        title={t('Amounts between places')}
        text={t('A wider link carries more. The number stands beside the link and in the table.')}
      >
        <ExamplePreview id="flow-direction-graph-visits" title={t('Amounts between places')}>
          <GenUXFlowDirectionGraph
            title={t('Visits to the shop')}
            description={t('Visits in one week, from the source to the last page.')}
            nodes={[
              { id: 'search', label: t('Search engine') },
              { id: 'mail', label: t('Newsletter') },
              { id: 'home', label: t('Home page') },
              { id: 'product', label: t('Product page') },
              { id: 'basket', label: t('Basket') },
            ]}
            links={[
              { source: 'search', target: 'home', value: 900 },
              { source: 'search', target: 'product', value: 1400 },
              { source: 'mail', target: 'product', value: 350 },
              { source: 'home', target: 'product', value: 600 },
              { source: 'product', target: 'basket', value: 480 },
            ]}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="flow-direction-graph-stock"
        eyebrow={t('02 · Named amounts')}
        title={t('Amounts with a name')}
        text={t('A label says what moves when the number alone is not enough.')}
      >
        <ExamplePreview id="flow-direction-graph-stock" title={t('Amounts with a name')}>
          <GenUXFlowDirectionGraph
            title={t('Stock between warehouses')}
            nodes={[
              { id: 'north', label: t('North warehouse'), detail: t('Main stock') },
              { id: 'south', label: t('South warehouse') },
              { id: 'shop', label: t('City shop') },
              { id: 'web', label: t('Web orders') },
            ]}
            links={[
              { source: 'north', target: 'south', label: t('Boxes'), value: 120 },
              { source: 'north', target: 'web', label: t('Boxes'), value: 260 },
              { source: 'south', target: 'shop', label: t('Boxes'), value: 90 },
            ]}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function FlowDirectionGraphDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <FlowDirectionGraphExamples />
    </GraphPage>
  );
}
