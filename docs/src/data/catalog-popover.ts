import type { ComponentDoc } from './catalog';
export const popoverComponent: ComponentDoc = {
  slug: 'popover',
  title: 'Popover',
  summary: 'Open a small panel of details beside its trigger.',
  antdComponent: 'Popover',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/popover/',
  whenToUse: ['Open a small panel of details beside its trigger.'],
  examples: [
    {
      id: 'primary',
      title: 'Above',
      description: 'Open a small panel of details beside its trigger.',
      code: "import { useState, useRef } from 'react';\nimport GenUXPopover from '../src/react/GenUXPopover';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [open, setOpen] = useState(false);\n  const target = useRef<HTMLButtonElement>(null);\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXPopover\n        open={open}\n        onOpenChange={setOpen}\n        placement={alt ? 'bottom' : 'top'}\n        title={t('Draft details')}\n        content={\n          <div>\n            <p>{t('Only visible to you')}</p>\n            <button\n              type=\"button\"\n              onClick={() => {\n                setOpen(false);\n                target.current?.focus();\n              }}\n            >\n              {t('Close')}\n            </button>\n          </div>\n        }\n      >\n        <button ref={target} type=\"button\" aria-expanded={open}>\n          {t('Draft details')}\n        </button>\n      </GenUXPopover>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Below',
      description: 'Provide a close control inside an interactive panel.',
      code: "import { useState, useRef } from 'react';\nimport GenUXPopover from '../src/react/GenUXPopover';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [open, setOpen] = useState(false);\n  const target = useRef<HTMLButtonElement>(null);\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXPopover\n        open={open}\n        onOpenChange={setOpen}\n        placement={alt ? 'bottom' : 'top'}\n        title={t('Draft details')}\n        content={\n          <div>\n            <p>{t('Only visible to you')}</p>\n            <button\n              type=\"button\"\n              onClick={() => {\n                setOpen(false);\n                target.current?.focus();\n              }}\n            >\n              {t('Close')}\n            </button>\n          </div>\n        }\n      >\n        <button ref={target} type=\"button\" aria-expanded={open}>\n          {t('Draft details')}\n        </button>\n      </GenUXPopover>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription:
    'Click opens the panel from a focusable button. Track open state with onOpenChange.',
  api: [
    {
      property: 'content',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Provide a close control inside an interactive panel.',
    },
    {
      property: 'trigger',
      type: 'PopoverProps["trigger"]',
      defaultValue: 'click',
      description:
        'Click opens the panel from a focusable button. Track open state with onOpenChange.',
    },
  ],
  accessibility: ['Provide a close control inside an interactive panel.'],
  notes: ['Local example data stays in this preview.'],
};
