import type { ComponentDoc } from './catalog';
export const conversationsComponent: ComponentDoc = {
  slug: 'conversations',
  title: 'Conversations',
  summary: 'Select and group previous conversations.',
  antdComponent: 'Ant Design X · Conversations',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/conversations/',
  whenToUse: ['Select and group previous conversations.'],
  examples: [
    {
      id: 'primary',
      title: 'List',
      description: 'Select and group previous conversations.',
      code: "import { useState } from 'react';\nimport GenUXConversations from '../src/react/GenUXConversations';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [active, setActive] = useState('a');\n  const [items, setItems] = useState([\n    { key: 'a', label: t('Draft details'), group: t('Today') },\n    { key: 'b', label: t('Import progress'), group: t('Yesterday') },\n  ]);\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXConversations\n        activeKey={active}\n        onActiveChange={setActive}\n        groupable={alt}\n        items={items}\n        menu={item => ({\n          items: [{ key: 'remove', label: t('Remove') }],\n          onClick: () => setItems(list => list.filter(row => row.key !== item.key)),\n        })}\n      />\n      <p role=\"status\">\n        {items.find(row => row.key === active)?.label ?? t('Choose a conversation')}\n      </p>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Grouped',
      description: 'Reflect the selected conversation in the reading pane.',
      code: "import { useState } from 'react';\nimport GenUXConversations from '../src/react/GenUXConversations';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [active, setActive] = useState('a');\n  const [items, setItems] = useState([\n    { key: 'a', label: t('Draft details'), group: t('Today') },\n    { key: 'b', label: t('Import progress'), group: t('Yesterday') },\n  ]);\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXConversations\n        activeKey={active}\n        onActiveChange={setActive}\n        groupable={alt}\n        items={items}\n        menu={item => ({\n          items: [{ key: 'remove', label: t('Remove') }],\n          onClick: () => setItems(list => list.filter(row => row.key !== item.key)),\n        })}\n      />\n      <p role=\"status\">\n        {items.find(row => row.key === active)?.label ?? t('Choose a conversation')}\n      </p>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Pair this key with onActiveChange to keep the list and reading pane in sync.',
  api: [
    {
      property: 'items',
      type: 'ConversationItemType[]',
      defaultValue: 'Required',
      description: 'Reflect the selected conversation in the reading pane.',
    },
    {
      property: 'activeKey',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Pair this key with onActiveChange to keep the list and reading pane in sync.',
    },
  ],
  accessibility: ['Reflect the selected conversation in the reading pane.'],
  notes: ['Local example data stays in this preview.'],
};
