import type { ComponentDoc } from './catalog';
export const sourcesComponent: ComponentDoc = {
  slug: 'sources',
  title: 'Sources',
  summary: 'Let people check the references behind an answer without losing their place.',
  antdComponent: 'Ant Design X · Sources',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/sources/',
  whenToUse: [
    'Put each source beside the claim it supports.',
    'Name private records without inventing a public link.',
  ],
  examples: [
    {
      id: 'references',
      title: 'Reference links',
      description: 'Open the list to read the official component guides.',
      code: `import GenUXSources from '../src/react/GenUXSources';
import '../src/styles/genux-conversation.css';

export default function Example() {
  // Render within GenUXProvider and XProvider.
  return (
    <GenUXSources
      defaultExpanded
      items={[
        {
          key: 'bubble',
          title: 'Bubble',
          url: 'https://x.ant.design/components/bubble/',
        },
        {
          key: 'sources',
          title: 'Sources',
          url: 'https://x.ant.design/components/sources/',
        },
      ]}
    />
  );
}`,
    },
    {
      id: 'records',
      title: 'Local records',
      description: 'Toggle the order records from a controlled list.',
      code: `import { useState } from 'react';
import GenUXSources from '../src/react/GenUXSources';
import '../src/styles/genux-conversation.css';

export default function Example() {
  const [open, setOpen] = useState(true);
  // Render within GenUXProvider and XProvider.
  return (
    <GenUXSources
      label="Order records"
      expanded={open}
      onExpand={setOpen}
      items={[{ key: 'branch', title: 'Branch register', description: 'Moda' }]}
    />
  );
}`,
    },
    {
      id: 'empty',
      title: 'Missing references',
      description: 'Show a clear explanation when no sources are available.',
      code: `import GenUXSources from '../src/react/GenUXSources';
import '../src/styles/genux-conversation.css';

export default function Example() {
  // Render within GenUXProvider and XProvider.
  return <GenUXSources items={[]} emptyText="No references available" />;
}`,
    },
  ],
  api: [
    {
      property: 'items',
      type: 'readonly GenUXSourceItem[]',
      defaultValue: 'Required',
      description: 'Give each entry a stable key, a title and an optional description.',
    },
    {
      property: 'items[].url',
      type: 'string',
      defaultValue: 'undefined',
      description:
        'Only absolute HTTP and HTTPS addresses become links. Other records remain readable.',
    },
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Sources',
      description: 'Heading before the source count.',
    },
    {
      property: 'defaultExpanded',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Initial state when the host does not control expansion.',
    },
    {
      property: 'expanded / onExpand',
      type: 'boolean / (open: boolean) => void',
      defaultValue: 'undefined',
      description: 'Control the list from the host application.',
    },
    {
      property: 'emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Text shown instead of an empty toggle.',
    },
  ],
  accessibility: ['Enter and Space toggle the sources. Links follow their visible order.'],
  notes: [
    'Import this component from genux/genux with the optional Ant Design X packages. Wrap the conversation once with XProvider inside GenUXProvider.',
  ],
};
