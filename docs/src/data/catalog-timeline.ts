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
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTimeline from '../src/react/GenUXTimeline';
import '../src/styles/genux-timeline.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXTimeline label="Shipment history" reverse items={[
      { key: 'sent', title: 'Dispatched', time: { dateTime: '2026-12-17', label: '17 Dec' } },
      { key: 'arrived', title: 'Ready for pickup' }
    ]} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'milestones',
      title: 'Project milestones',
      description: 'Use both sides of the line when there is room.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTimeline from '../src/react/GenUXTimeline';
import '../src/styles/genux-timeline.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXTimeline label="Project" mode="alternate" items={[
      { key: 'review', title: 'Design review' },
      { key: 'release', title: 'Release' }
    ]} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'updates',
      title: 'Pending and empty states',
      description: 'Clear and restore a return history.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTimeline from '../src/react/GenUXTimeline';
import '../src/styles/genux-timeline.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXTimeline label="Returns" items={[{key:'check', title:'Quality check', pending:true}]} />
  </GenUXProvider>;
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
      type: "'start' | 'alternate'",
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
