import type { ComponentDoc } from './catalog';
export const timelineComponent: ComponentDoc = {
  slug: 'timeline',
  title: 'Timeline',
  summary: 'Trace changes to an order or a project in the order they happened.',
  antdComponent: 'Timeline',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/timeline/',
  whenToUse: [
    'Show what happened and when. Use Steps to guide someone through a task.',
    'Keep each timestamp with its event when changing the order.',
  ],
  examples: [
    {
      id: 'shipment',
      title: 'Shipment history',
      description: 'Switch between the first and most recent scan.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTimeline from '../src/react/GenUXTimeline';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-timeline.css';

export default function Example({
  side = 'start',
}: { side?: 'start' | 'end' | 'alternate' } = {}) {
  const { t } = useI18n();
  const [reverse, setReverse] = useState(false);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-timeline-example">
        <GenUXButton
          fill="outline"
          size="sm"
          text={t(reverse ? 'Oldest first' : 'Newest first')}
          onClick={() => setReverse(!reverse)}
        />
        <GenUXTimeline
          label={t('Shipment history')}
          mode={side}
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'milestones',
      title: 'Project milestones',
      description: 'Use both sides of the line when there is room.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTimeline from '../src/react/GenUXTimeline';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-timeline.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'updates',
      title: 'Pending and empty states',
      description: 'Clear and restore a return history.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTimeline from '../src/react/GenUXTimeline';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-timeline.css';

export default function Example({
  pending = 'pending',
}: { pending?: 'pending' | 'complete' } = {}) {
  const { t } = useI18n();
  const [show, setShow] = useState(true);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-timeline-example">
        <GenUXTimeline
          label={t('Return history')}
          items={
            show
              ? [
                  { key: 'received', title: t('Return received') },
                  {
                    key: 'inspect',
                    title: t('Quality check'),
                    pending: pending === 'pending',
                    detail: pending === 'complete' ? t('Check complete') : undefined,
                  },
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Name this history for assistive technology.',
    },
    {
      property: 'items',
      type: 'readonly GenUXTimelineItem[]',
      defaultValue: 'Required',
      description: 'Supply a unique key, title and optional detail for each event.',
    },
    {
      property: 'items[].time',
      type: '{ dateTime: string, label: string }',
      defaultValue: 'undefined',
      description: 'Pair an ISO date with its visible label.',
    },
    {
      property: 'items[].pending',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Show an activity indicator and a text status.',
    },
    {
      property: 'reverse',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Reverse display order without changing the input.',
    },
    {
      property: 'mode',
      type: "'start' | 'end' | 'alternate'",
      defaultValue: 'start',
      description: 'Place events on one or both sides.',
    },
    {
      property: 'emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Message shown when the history is empty.',
    },
  ],
  accessibility: ['A pending event includes a visible status. Dates use the time element.'],
  notes: ['Alternating events move to one side below 640 CSS pixels of available width.'],
};
