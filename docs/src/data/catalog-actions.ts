import type { ComponentDoc } from './catalog';
export const actionsComponent: ComponentDoc = {
  slug: 'actions',
  title: 'Actions',
  summary: 'Offer copy, retry and feedback controls for a reply.',
  antdComponent: 'Ant Design X · Actions',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/actions/',
  whenToUse: ['Offer copy, retry and feedback controls for a reply.'],
  examples: [
    {
      id: 'primary',
      title: 'Compact',
      description: 'Offer copy, retry and feedback controls for a reply.',
      code: "import { useState } from 'react';\nimport GenUXActions from '../src/react/GenUXActions';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [message, setMessage] = useState('');\n  const [version, setVersion] = useState(1);\n  const reply = t('Draft') + ' ' + version;\n  async function act(key: string) {\n    if (key === 'retry') {\n      setVersion(v => v + 1);\n      setMessage('');\n    } else if (key === 'like') setMessage(t('Liked'));\n    else\n      try {\n        await navigator.clipboard.writeText(reply);\n        setMessage(t('Copied'));\n      } catch {\n        setMessage(t('Copy unavailable'));\n      }\n  }\n  return (\n    <div className=\"genux-reply-example\">\n      <p>{reply}</p>\n      <GenUXActions\n        items={[\n          { key: 'copy', label: t('Copy') },\n          ...(alt\n            ? [\n                { key: 'retry', label: t('Retry') },\n                { key: 'like', label: t('Like') },\n              ]\n            : []),\n        ]}\n        onAction={key => void act(key)}\n      />\n      <span role=\"status\">{message}</span>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Full',
      description: 'Give every action a unique key and a visible name.',
      code: "import { useState } from 'react';\nimport GenUXActions from '../src/react/GenUXActions';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [message, setMessage] = useState('');\n  const [version, setVersion] = useState(1);\n  const reply = t('Draft') + ' ' + version;\n  async function act(key: string) {\n    if (key === 'retry') {\n      setVersion(v => v + 1);\n      setMessage('');\n    } else if (key === 'like') setMessage(t('Liked'));\n    else\n      try {\n        await navigator.clipboard.writeText(reply);\n        setMessage(t('Copied'));\n      } catch {\n        setMessage(t('Copy unavailable'));\n      }\n  }\n  return (\n    <div className=\"genux-reply-example\">\n      <p>{reply}</p>\n      <GenUXActions\n        items={[\n          { key: 'copy', label: t('Copy') },\n          ...(alt\n            ? [\n                { key: 'retry', label: t('Retry') },\n                { key: 'like', label: t('Like') },\n              ]\n            : []),\n        ]}\n        onAction={key => void act(key)}\n      />\n      <span role=\"status\">{message}</span>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'The handler receives the selected key. Disabled actions never invoke it.',
  api: [
    {
      property: 'items',
      type: 'Action[]',
      defaultValue: 'Required',
      description: 'Give every action a unique key and a visible name.',
    },
    {
      property: 'onAction',
      type: '(key: string) => void',
      defaultValue: 'Required',
      description: 'The handler receives the selected key. Disabled actions never invoke it.',
    },
  ],
  accessibility: ['Give every action a unique key and a visible name.'],
  notes: ['Local example data stays in this preview.'],
};
