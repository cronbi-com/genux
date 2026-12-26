import type { ComponentDoc } from './catalog';
export const tooltipComponent: ComponentDoc = {
  slug: 'tooltip',
  title: 'Tooltip',
  summary: 'Explain a control on hover or keyboard focus.',
  antdComponent: 'Tooltip',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/tooltip/',
  whenToUse: ['Explain a control on hover or keyboard focus.'],
  examples: [
    {
      id: 'primary',
      title: 'Above',
      description: 'Explain a control on hover or keyboard focus.',
      code: "import { useState } from 'react';\nimport GenUXTooltip from '../src/react/GenUXTooltip';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [saved, setSaved] = useState(false);\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXTooltip title={t('Mark this draft for review')} placement={alt ? 'bottom' : 'top'}>\n        <GenUXButton\n          text={saved ? t('Marked for review') : t('Mark for review')}\n          aria-pressed={saved}\n          onClick={() => setSaved(!saved)}\n        />\n      </GenUXTooltip>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Below',
      description: 'Keep the button name visible when the hint closes.',
      code: "import { useState } from 'react';\nimport GenUXTooltip from '../src/react/GenUXTooltip';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [saved, setSaved] = useState(false);\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXTooltip title={t('Mark this draft for review')} placement={alt ? 'bottom' : 'top'}>\n        <GenUXButton\n          text={saved ? t('Marked for review') : t('Mark for review')}\n          aria-pressed={saved}\n          onClick={() => setSaved(!saved)}\n        />\n      </GenUXTooltip>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Choose the preferred side. The overlay can move when space runs out.',
  api: [
    {
      property: 'title',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Keep the button name visible when the hint closes.',
    },
    {
      property: 'placement',
      type: 'TooltipProps["placement"]',
      defaultValue: 'top',
      description: 'Choose the preferred side. The overlay can move when space runs out.',
    },
  ],
  accessibility: ['Keep the button name visible when the hint closes.'],
  notes: ['Local example data stays in this preview.'],
};
