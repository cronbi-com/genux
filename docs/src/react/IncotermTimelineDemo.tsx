import { useI18n } from './useI18n';
import GenUXIncotermTimeline from './GenUXIncotermTimeline';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function SplitExample() {
  const { t } = useI18n();

  return (
    <GenUXIncotermTimeline
      code="CPT"
      stops={[
        { id: 'warehouse', label: t('Seller warehouse') },
        { id: 'carrier', label: t('Carrier') },
        { id: 'customs', label: t('Customs') },
        { id: 'buyer', label: t('Buyer') },
      ]}
      costUntil="customs"
      riskUntil="carrier"
    />
  );
}

function DeliveredExample() {
  const { t } = useI18n();

  return (
    <GenUXIncotermTimeline
      code="DDP"
      stops={[
        { id: 'warehouse', label: t('Seller warehouse') },
        { id: 'carrier', label: t('Carrier') },
        { id: 'customs', label: t('Customs') },
        { id: 'buyer', label: t('Buyer') },
      ]}
      costUntil="buyer"
      riskUntil="buyer"
    />
  );
}

export default function IncotermTimelineDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="incoterm-timeline-split" title={t('Cost and risk end apart')}>
        <SplitExample />
      </ExamplePreview>
      <ExamplePreview id="incoterm-timeline-delivered" title={t('Delivered to the buyer')}>
        <DeliveredExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
