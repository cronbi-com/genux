import type { ComponentDoc } from './catalog';
export const incotermTimelineComponent: ComponentDoc = {
  slug: 'incoterm-timeline',
  title: 'Incoterm timeline',
  summary: 'Show how far the seller pays the costs and carries the risk.',
  antdComponent: 'Composition: Steps',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/steps/',
  whenToUse: [
    'Explain a delivery term before the buyer agrees to it.',
    'Pass the limits that your contract defines; the component holds no trade rules.',
  ],
  examples: [
    {
      id: 'split',
      title: 'Cost and risk end apart',
      description: 'The seller pays for the transport while the risk passes earlier.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXIncotermTimeline from '../src/react/GenUXIncotermTimeline';
import '../src/styles/genux-steps.css';
import '../src/styles/genux-incoterm-timeline.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'delivered',
      title: 'Delivered to the buyer',
      description: 'Cost and risk stay with the seller to the last stop.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXIncotermTimeline from '../src/react/GenUXIncotermTimeline';
import '../src/styles/genux-steps.css';
import '../src/styles/genux-incoterm-timeline.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'code',
      type: 'string',
      defaultValue: 'Required',
      description: 'The delivery term as agreed.',
    },
    {
      property: 'stops',
      type: '{ id: string; label: string }[]',
      defaultValue: 'Required',
      description: 'The stops of the delivery, in order.',
    },
    {
      property: 'costUntil',
      type: 'string',
      defaultValue: 'Required',
      description: 'ID of the last stop the seller pays for.',
    },
    {
      property: 'riskUntil',
      type: 'string',
      defaultValue: 'Required',
      description: 'ID of the last stop where the seller carries the risk.',
    },
  ],
  accessibility: [
    'A sentence states who covers what, so the lines are never needed to understand it.',
  ],
  notes: ['The examples simplify the terms. Use the limits of your own contract.'],
};
