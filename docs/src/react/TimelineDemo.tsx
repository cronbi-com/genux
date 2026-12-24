import { useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXTimeline from './GenUXTimeline';
import GenUXButton from './GenUXButton';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function TimelineDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [reverse, setReverse] = useState(false);
  const [show, setShow] = useState(true);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="timeline-shipment" title={t('Shipment history')}>
        <div className="genux-timeline-example">
          <GenUXButton
            fill="outline"
            size="sm"
            text={t(reverse ? 'Oldest first' : 'Newest first')}
            onClick={() => setReverse(!reverse)}
          />
          <GenUXTimeline
            label={t('Shipment history')}
            reverse={reverse}
            items={[
              {
                key: 'placed',
                time: { dateTime: '2026-12-16T09:10:00+03:00', label: t('16 Dec · 09:10') },
                title: t('Order confirmed'),
                detail: t('Payment received for order GX-284.'),
              },
              {
                key: 'sent',
                time: { dateTime: '2026-12-17T14:30:00+03:00', label: t('17 Dec · 14:30') },
                title: t('Handed to the carrier'),
                detail: t('The parcel left the İstanbul warehouse.'),
              },
              {
                key: 'arrival',
                time: { dateTime: '2026-12-18T11:40:00+03:00', label: t('18 Dec · 11:40') },
                title: t('Ready for pickup'),
                detail: t('Collect your parcel at the Moda branch.'),
              },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="timeline-milestones" title={t('Project milestones')}>
        <div className="genux-timeline-example">
          <GenUXTimeline
            label={t('Project milestones')}
            mode="alternate"
            items={[
              {
                key: 'scope',
                title: t('Scope agreed'),
                detail: t('The team chose the first three product categories.'),
              },
              {
                key: 'review',
                title: t('Design review'),
                detail: t('Product cards were checked on narrow screens.'),
              },
              {
                key: 'release',
                title: t('Collection published'),
                detail: t('The new catalogue is available in both languages.'),
              },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="timeline-updates" title={t('Pending and empty states')}>
        <div className="genux-timeline-example">
          <GenUXTimeline
            label={t('Return history')}
            items={
              show
                ? [
                    { key: 'received', title: t('Return received') },
                    { key: 'inspect', title: t('Quality check'), pending: true },
                  ]
                : []
            }
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(show ? 'Clear history' : 'Restore history')}
            onClick={() => setShow(!show)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
