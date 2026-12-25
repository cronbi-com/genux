import ExamplePreview from './ExamplePreview';
import GenUXNetworkGraph from './GenUXNetworkGraph';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function NetworkGraphExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="network-graph-systems"
        eyebrow={t('01 · Linked items')}
        title={t('Systems that share data')}
        text={t(
          'There is no first and no last item. Press one to see everything it is linked with.',
        )}
      >
        <ExamplePreview id="network-graph-systems" title={t('Systems that share data')}>
          <GenUXNetworkGraph
            title={t('Shop systems')}
            description={t('Each link is an exchange of data.')}
            defaultSelectedId="orders"
            nodes={[
              { id: 'orders', label: t('Orders') },
              { id: 'stock', label: t('Inventory') },
              { id: 'till', label: t('Till') },
              { id: 'invoice', label: t('Invoices') },
              { id: 'web', label: t('Web shop') },
              { id: 'report', label: t('Reports') },
            ]}
            links={[
              { source: 'web', target: 'orders' },
              { source: 'till', target: 'orders' },
              { source: 'orders', target: 'stock' },
              { source: 'orders', target: 'invoice' },
              { source: 'invoice', target: 'report' },
              { source: 'stock', target: 'report' },
            ]}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="network-graph-roles"
        eyebrow={t('02 · Kinds')}
        title={t('People and projects')}
        text={t('A mark tells people and projects apart, so the net is clear without color.')}
      >
        <ExamplePreview id="network-graph-roles" title={t('People and projects')}>
          <GenUXNetworkGraph
            title={t('Who works on what')}
            kinds={[
              { id: 'person', label: t('Person') },
              { id: 'project', label: t('Project') },
            ]}
            nodes={[
              { id: 'elif', label: t('Elif'), kind: 'person' },
              { id: 'can', label: t('Can'), kind: 'person' },
              { id: 'deniz', label: t('Deniz'), kind: 'person' },
              { id: 'site', label: t('New website'), kind: 'project' },
              { id: 'move', label: t('Warehouse move'), kind: 'project' },
            ]}
            links={[
              { source: 'elif', target: 'site' },
              { source: 'can', target: 'site' },
              { source: 'can', target: 'move' },
              { source: 'deniz', target: 'move' },
            ]}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function NetworkGraphDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <NetworkGraphExamples />
    </GraphPage>
  );
}
