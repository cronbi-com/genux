import ExamplePreview from './ExamplePreview';
import GenUXFlowGraph from './GenUXFlowGraph';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function FlowGraphExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="flow-graph-steps"
        eyebrow={t('01 · One path')}
        title={t('Steps in order')}
        text={t(
          'Each step leads to the next one. A narrow place shows the same steps from top to bottom.',
        )}
      >
        <ExamplePreview id="flow-graph-steps" title={t('Steps in order')}>
          <GenUXFlowGraph
            title={t('Order to delivery')}
            description={t('Four steps from the order to the door.')}
            nodes={[
              { id: 'order', label: t('Order received') },
              { id: 'pack', label: t('Pack') },
              { id: 'ship', label: t('Ship') },
              { id: 'deliver', label: t('Deliver') },
            ]}
            links={[
              { source: 'order', target: 'pack' },
              { source: 'pack', target: 'ship' },
              { source: 'ship', target: 'deliver' },
            ]}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="flow-graph-decision"
        eyebrow={t('02 · Decisions')}
        title={t('Decisions and results')}
        text={t(
          'A mark shows the kind of each step and the link names the answer. Press a step to follow its links.',
        )}
      >
        <ExamplePreview id="flow-graph-decision" title={t('Decisions and results')}>
          <GenUXFlowGraph
            title={t('Return of a product')}
            description={t('The check decides between a refund and a repair.')}
            kinds={[
              { id: 'step', label: t('Step') },
              { id: 'decision', label: t('Decision') },
              { id: 'end', label: t('Result') },
            ]}
            defaultSelectedId="check"
            nodes={[
              { id: 'request', label: t('Return request'), detail: t('Customer'), kind: 'step' },
              { id: 'check', label: t('Is it damaged?'), detail: t('Warehouse'), kind: 'decision' },
              { id: 'repair', label: t('Repair'), detail: t('Workshop'), kind: 'step' },
              { id: 'refund', label: t('Refund'), detail: t('Finance'), kind: 'end' },
              { id: 'sent', label: t('Send back'), detail: t('Warehouse'), kind: 'end' },
            ]}
            links={[
              { source: 'request', target: 'check' },
              { source: 'check', target: 'repair', label: t('Yes') },
              { source: 'check', target: 'refund', label: t('No') },
              { source: 'repair', target: 'sent' },
            ]}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function FlowGraphDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <FlowGraphExamples />
    </GraphPage>
  );
}
