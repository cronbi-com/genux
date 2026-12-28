import type { ComponentDoc } from './catalog';
export const slaIndicatorComponent: ComponentDoc = {
  slug: 'sla-indicator',
  title: 'SLA indicator',
  summary: 'Show the time left until a promised response or resolution.',
  antdComponent: 'Composition: Progress and Statistic',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/progress/',
  whenToUse: [
    'Show agents which promise runs out first.',
    'Pass the response time once it exists; the indicator then counts the resolution.',
  ],
  examples: [
    {
      id: 'states',
      title: 'On time, soon and overdue',
      description: 'Each state is written out; color only supports it.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSlaIndicator from '../src/react/GenUXSlaIndicator';
import '../src/styles/genux-statistic.css';
import '../src/styles/genux-status.css';
import '../src/styles/genux-sla-indicator.css';

const reference = new Date('2027-03-10T09:00:00Z');
export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <div className="genux-sla-example">
        <GenUXSlaIndicator
          now={reference}
          startedOn="2027-03-10T06:00:00Z"
          responseBy="2027-03-10T14:30:00Z"
        />
        <GenUXSlaIndicator
          now={reference}
          startedOn="2027-03-10T06:00:00Z"
          responseBy="2027-03-10T09:25:00Z"
        />
        <GenUXSlaIndicator
          now={reference}
          startedOn="2027-03-08T06:00:00Z"
          responseBy="2027-03-09T07:00:00Z"
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'resolution',
      title: 'After the first response',
      description: 'Once someone has answered, the resolution deadline counts.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSlaIndicator from '../src/react/GenUXSlaIndicator';
import '../src/styles/genux-statistic.css';
import '../src/styles/genux-status.css';
import '../src/styles/genux-sla-indicator.css';

const reference = new Date('2027-03-10T09:00:00Z');
export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXSlaIndicator
        now={reference}
        responseBy="2027-03-10T08:00:00Z"
        respondedOn="2027-03-10T07:40:00Z"
        resolutionBy="2027-03-12T15:00:00Z"
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'responseBy',
      type: 'string | Date',
      defaultValue: 'undefined',
      description: 'Deadline of the first response.',
    },
    {
      property: 'resolutionBy',
      type: 'string | Date',
      defaultValue: 'undefined',
      description: 'Deadline of the resolution; counts after the response.',
    },
    {
      property: 'respondedOn',
      type: 'string | Date',
      defaultValue: 'undefined',
      description: 'When the first response was sent.',
    },
    {
      property: 'startedOn',
      type: 'string | Date',
      defaultValue: 'undefined',
      description: 'When the clock started; adds the bar of time used.',
    },
    {
      property: 'label',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Replaces the default title.',
    },
    {
      property: 'now',
      type: 'Date',
      defaultValue: 'undefined',
      description:
        'Fixed reference time for examples and tests. Left out, the clock updates each minute.',
    },
  ],
  accessibility: ['The state is always in words: time left, due soon or overdue.'],
  notes: [
    'Without a deadline the component renders nothing. Business hours and pauses belong in the deadline you pass.',
  ],
};
