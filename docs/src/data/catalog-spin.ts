import type { ComponentDoc } from './catalog';
export const spinComponent: ComponentDoc = {
  slug: 'spin',
  title: 'Spin',
  summary: 'Signal that a request is still running.',
  antdComponent: 'Spin',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/spin/',
  whenToUse: ['Signal that a request is still running.'],
  examples: [
    {
      id: 'primary',
      title: 'Small',
      description: 'Signal that a request is still running.',
      code: "import GenUXSpin from '../src/react/GenUXSpin';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXSpin size={alt ? 'large' : 'small'} label={t('Loading records')} />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Large',
      description: 'Name the operation so the indicator has a readable equivalent.',
      code: "import GenUXSpin from '../src/react/GenUXSpin';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXSpin size={alt ? 'large' : 'small'} label={t('Loading records')} />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Set spinning to false when the request settles to clear the status text.',
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Name the operation so the indicator has a readable equivalent.',
    },
    {
      property: 'spinning',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Set spinning to false when the request settles to clear the status text.',
    },
  ],
  accessibility: ['Name the operation so the indicator has a readable equivalent.'],
  notes: ['Local example data stays in this preview.'],
};
