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
      code: `import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import '../src/styles/genux-conversation.css';

export default function Example() {
  // Render within GenUXProvider and XProvider.
  return (
    <GenUXThoughtChain
      label="Order checks"
      defaultExpandedKeys={['order']}
      items={[
        {
          key: 'order',
          title: 'Find order',
          status: 'success',
          detail: 'Order found.',
        },
        { key: 'pickup', title: 'Check pickup point', status: 'loading' },
        { key: 'slip', title: 'Prepare pickup slip', status: 'waiting' },
      ]}
    />
  );
}`,
    },
    {
      id: 'retry',
      title: 'Retry a failed check',
      description: 'Retry without closing the detail you are reading.',
      code: `import { useState } from 'react';
import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import '../src/styles/genux-conversation.css';

export default function Example() {
  const [open, setOpen] = useState<string[]>([]);
  // Render within GenUXProvider and XProvider.
  return (
    <GenUXThoughtChain
      label="Stock"
      expandedKeys={open}
      onExpand={setOpen}
      items={[
        {
          key: 'stock',
          title: 'Check stock',
          status: 'error',
          detail: 'Inventory record unavailable.',
        },
      ]}
    />
  );
}`,
    },
    {
      id: 'cancel',
      title: 'Stop a check',
      description: 'Stop and restart the sample delivery check.',
      code: `import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import '../src/styles/genux-conversation.css';

export default function Example() {
  // Render within GenUXProvider and XProvider.
  return (
    <GenUXThoughtChain
      label="Delivery"
      items={[{ key: 'slot', title: 'Confirm delivery window', status: 'abort' }]}
    />
  );
}`,
    },
  ],
  api: [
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
