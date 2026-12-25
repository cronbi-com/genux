import type { ComponentDoc } from './catalog';
export const progressComponent: ComponentDoc = {
  slug: 'progress',
  title: 'Progress',
  summary: 'Track the completed share of a task.',
  antdComponent: 'Progress',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/progress/',
  whenToUse: ['Track the completed share of a task.'],
  examples: [
    {
      id: 'primary',
      title: 'Line',
      description: 'Track the completed share of a task.',
      code: "import GenUXProgress from '../src/react/GenUXProgress';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXProgress type={alt ? 'circle' : 'line'} label={t('Import progress')} percent={64} />\n      <GenUXProgress label={t('Completed steps')} steps={5} percent={60} />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Circle',
      description: 'Show the exact percentage with the progress shape.',
      code: "import GenUXProgress from '../src/react/GenUXProgress';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXProgress type={alt ? 'circle' : 'line'} label={t('Import progress')} percent={64} />\n      <GenUXProgress label={t('Completed steps')} steps={5} percent={60} />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Name the task separately from its numerical percentage.',
  api: [
    {
      property: 'percent',
      type: 'number',
      defaultValue: '0',
      description: 'Show the exact percentage with the progress shape.',
    },
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Name the task separately from its numerical percentage.',
    },
  ],
  accessibility: ['Show the exact percentage with the progress shape.'],
  notes: ['Local example data stays in this preview.'],
};
