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
      code: `import { useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSources from '../src/react/GenUXSources';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';

export default function Example({
  details = 'show',
  target = 'current',
}: { details?: 'show' | 'hide'; target?: 'current' | 'new' } = {}) {
  const { t } = useI18n();
  const [show, setShow] = useState(false);

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXSources
            showDescriptions={details === 'show'}
            newTab={target === 'new'}
            defaultExpanded
            label={t('Component guides')}
            items={[
              {
                key: 'bubble',
                title: 'Ant Design X · Bubble',
                url: 'https://x.ant.design/components/bubble/',
                description: t('Message layout and streaming options.'),
              },
              {
                key: 'sources',
                title: 'Ant Design X · Sources',
                url: 'https://x.ant.design/components/sources/',
                description: t('Reference titles, links and expansion.'),
              },
            ]}
          />
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'records',
      title: 'Local records',
      description: 'Toggle the order records from a controlled list.',
      code: `import { useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSources from '../src/react/GenUXSources';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';

export default function Example({ details = 'show' }: { details?: 'show' | 'hide' } = {}) {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(true);
  const records = [
    {
      key: 'order',
      title: t('Order summary'),
      description: t('GX-284 · Ready for pickup'),
    },
    {
      key: 'branch',
      title: t('Branch register'),
      description: t('Moda · Open until 18:00'),
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXSources
            showDescriptions={details === 'show'}
            label={t('Order records')}
            expanded={open}
            onExpand={setOpen}
            items={records}
          />
          <small>{t('These sample records have no public link.')}</small>
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'empty',
      title: 'Missing references',
      description: 'Show a clear explanation when no sources are available.',
      code: `import { useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXSources from '../src/react/GenUXSources';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';

export default function Example({ details = 'show' }: { details?: 'show' | 'hide' } = {}) {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const records = [
    {
      key: 'order',
      title: t('Order summary'),
      description: t('GX-284 · Ready for pickup'),
    },
    {
      key: 'branch',
      title: t('Branch register'),
      description: t('Moda · Open until 18:00'),
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXSources
            showDescriptions={details === 'show'}
            label={t('Order records')}
            defaultExpanded
            items={show ? records : []}
          />
          <GenUXButton
            fill="outline"
            size="sm"
            text={t(show ? 'Clear records' : 'Load records')}
            onClick={() => setShow(!show)}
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
      property: 'showDescriptions',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Show the supporting text below each title.',
    },
    {
      property: 'newTab',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Open web references in a new tab with a visible notice.',
    },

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
