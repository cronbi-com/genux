import type { ComponentDoc } from './catalog';
export const tourComponent: ComponentDoc = {
  slug: 'tour',
  title: 'Tour',
  summary: 'Guide people through controls in a sequence.',
  antdComponent: 'Tour',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/tour/',
  whenToUse: ['Guide people through controls in a sequence.'],
  examples: [
    {
      id: 'primary',
      title: 'Above',
      description: 'Guide people through controls in a sequence.',
      code: "import { useState, useRef } from 'react';\nimport GenUXTour from '../src/react/GenUXTour';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [open, setOpen] = useState(false);\n  const target = useRef<HTMLButtonElement>(null);\n  const detail = useRef<HTMLSpanElement>(null);\n  function close() {\n    setOpen(false);\n    target.current?.focus();\n  }\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXButton ref={target} text={t('Start tour')} onClick={() => setOpen(true)} />\n      <span ref={detail}>{t('Draft details')}</span>\n      <GenUXTour\n        open={open}\n        placement={alt ? 'bottom' : 'top'}\n        onClose={close}\n        onFinish={close}\n        steps={[\n          {\n            target: () => target.current!,\n            title: t('Start tour'),\n            description: t('Open this guide again here'),\n          },\n          {\n            target: () => detail.current!,\n            title: t('Draft details'),\n            description: t('Only visible to you'),\n          },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Below',
      description: 'Return focus to the start button when the tour ends.',
      code: "import { useState, useRef } from 'react';\nimport GenUXTour from '../src/react/GenUXTour';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [open, setOpen] = useState(false);\n  const target = useRef<HTMLButtonElement>(null);\n  const detail = useRef<HTMLSpanElement>(null);\n  function close() {\n    setOpen(false);\n    target.current?.focus();\n  }\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXButton ref={target} text={t('Start tour')} onClick={() => setOpen(true)} />\n      <span ref={detail}>{t('Draft details')}</span>\n      <GenUXTour\n        open={open}\n        placement={alt ? 'bottom' : 'top'}\n        onClose={close}\n        onFinish={close}\n        steps={[\n          {\n            target: () => target.current!,\n            title: t('Start tour'),\n            description: t('Open this guide again here'),\n          },\n          {\n            target: () => detail.current!,\n            title: t('Draft details'),\n            description: t('Only visible to you'),\n          },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Set open to false on close and finish to end a controlled tour.',
  api: [
    {
      property: 'steps',
      type: 'TourStepProps[]',
      defaultValue: 'Required',
      description: 'Return focus to the start button when the tour ends.',
    },
    {
      property: 'open',
      type: 'boolean',
      defaultValue: 'undefined',
      description: 'Set open to false on close and finish to end a controlled tour.',
    },
  ],
  accessibility: ['Return focus to the start button when the tour ends.'],
  notes: ['Local example data stays in this preview.'],
};
