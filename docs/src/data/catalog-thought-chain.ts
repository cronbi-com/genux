import type { ComponentDoc } from './catalog';
export const thoughtChainComponent: ComponentDoc = {
  slug: 'thought-chain',
  title: 'ThoughtChain',
  summary: 'Track the status of each task and inspect its result when needed.',
  antdComponent: 'Ant Design X · ThoughtChain',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/thought-chain/',
  whenToUse: [
    'Use observable operations such as finding an order or checking availability.',
    'Keep a failure and its recovery action together.',
  ],
  examples: [
    {
      id: 'progress',
      title: 'Order checks',
      description: 'Complete the pickup checks and inspect individual results.',
      code: `import { useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';

export default function Example({
  line = 'solid',
  expansion = 'order',
}: { line?: 'solid' | 'dashed' | 'none'; expansion?: 'order' | 'all' | 'none' } = {}) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXThoughtChain
            line={line === 'none' ? false : line}
            label={t('Order checks')}
            key={expansion}
            defaultExpandedKeys={
              expansion === 'order'
                ? ['order']
                : expansion === 'all'
                  ? ['order', 'branch', 'ticket']
                  : []
            }
            items={[
              {
                key: 'order',
                title: t('Match order number'),
                status: 'success',
                detail: t('Order GX-284 found.'),
              },
              {
                key: 'branch',
                title: t('Check pickup point'),
                status: done ? 'success' : 'loading',
                detail: t(
                  done ? 'Moda branch · Counter 2' : 'Looking up the branch register.',
                ),
              },
              {
                key: 'ticket',
                title: t('Prepare pickup slip'),
                status: done ? 'success' : 'waiting',
                detail: t(done ? 'Pickup slip ready.' : 'Waiting for the pickup point.'),
              },
            ]}
          />
          <GenUXButton
            fill="outline"
            size="sm"
            text={t(done ? 'Reset checks' : 'Complete checks')}
            onClick={() => setDone(!done)}
          />
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'retry',
      title: 'Retry a failed check',
      description: 'Retry without closing the detail you are reading.',
      code: `import { useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';

export default function Example({
  line = 'solid',
}: { line?: 'solid' | 'dashed' | 'none' } = {}) {
  const { t } = useI18n();
  const [retried, setRetried] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXThoughtChain
            line={line === 'none' ? false : line}
            label={t('Inventory review')}
            expandedKeys={expanded}
            onExpand={setExpanded}
            items={[
              {
                key: 'stock',
                title: t('Check stock'),
                status: retried ? 'success' : 'error',
                detail: t(
                  retried ? 'Two units reserved.' : 'Inventory record unavailable.',
                ),
              },
            ]}
          />
          <GenUXButton
            fill="outline"
            size="sm"
            text={t(retried ? 'Reset example' : 'Retry check')}
            onClick={() => setRetried(!retried)}
          />
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'cancel',
      title: 'Stop a check',
      description: 'Stop and restart the sample delivery check.',
      code: `import { useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';

export default function Example({
  line = 'solid',
}: { line?: 'solid' | 'dashed' | 'none' } = {}) {
  const { t } = useI18n();
  const [stopped, setStopped] = useState(false);

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXThoughtChain
            line={line === 'none' ? false : line}
            label={t('Delivery check')}
            items={[
              {
                key: 'delivery',
                title: t('Confirm delivery window'),
                status: stopped ? 'abort' : 'loading',
                detail: t(
                  stopped ? 'No delivery was booked.' : 'Checking available time slots.',
                ),
              },
            ]}
          />
          <GenUXButton
            fill="outline"
            size="sm"
            text={t(stopped ? 'Restart check' : 'Stop check')}
            onClick={() => setStopped(!stopped)}
          />
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'line',
      type: "false | 'solid' | 'dashed'",
      defaultValue: 'solid',
      description: 'Connect check steps with a solid or dashed line, or hide the connector.',
    },

    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Accessible name for this group of steps.',
    },
    {
      property: 'items',
      type: 'readonly GenUXThoughtStep[]',
      defaultValue: 'Required',
      description: 'Each step has a stable key, title and status.',
    },
    {
      property: 'items[].status',
      type: "'waiting' | 'loading' | 'success' | 'error' | 'abort'",
      defaultValue: 'Required',
      description: 'Report the observed state of the operation.',
    },
    {
      property: 'items[].detail',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Only steps with details can expand.',
    },
    {
      property: 'defaultExpandedKeys',
      type: 'readonly string[]',
      defaultValue: '[]',
      description: 'Steps open on first display.',
    },
    {
      property: 'expandedKeys / onExpand',
      type: 'readonly string[] / (keys: string[]) => void',
      defaultValue: 'undefined',
      description: 'Manage expanded steps from the application.',
    },
    {
      property: 'emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Text for a task with no steps.',
    },
  ],
  accessibility: ['Status is written next to each step. Enter or Space opens its details.'],
  notes: [
    'Import this component from genux/genux with the optional Ant Design X packages. Wrap the conversation once with XProvider inside GenUXProvider.',
    'These controls change sample states locally. The host application owns real operations.',
  ],
};
