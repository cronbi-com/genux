import type { ComponentDoc } from './catalog';
export const resultComponent: ComponentDoc = {
  slug: 'result',
  title: 'Result',
  summary: 'Summarize the outcome of an operation.',
  antdComponent: 'Result',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/result/',
  whenToUse: ['Summarize the outcome of an operation.'],
  examples: [
    {
      id: 'primary',
      title: 'Success',
      description: 'Summarize the outcome of an operation.',
      code: "import GenUXResult from '../src/react/GenUXResult';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXResult\n        status={alt ? 'error' : 'success'}\n        title={alt ? t('Import failed') : t('Import complete')}\n        subTitle={alt ? t('Check the file format') : t('All records are available')}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Error',
      description: 'State the outcome in words alongside the icon.',
      code: "import GenUXResult from '../src/react/GenUXResult';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXResult\n        status={alt ? 'error' : 'success'}\n        title={alt ? t('Import failed') : t('Import complete')}\n        subTitle={alt ? t('Check the file format') : t('All records are available')}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Choose success, error, warning or info to match the outcome.',
  api: [
    {
      property: 'title',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'State the outcome in words alongside the icon.',
    },
    {
      property: 'status',
      type: 'ResultProps["status"]',
      defaultValue: 'info',
      description: 'Choose success, error, warning or info to match the outcome.',
    },
  ],
  accessibility: ['State the outcome in words alongside the icon.'],
  notes: ['Local example data stays in this preview.'],
};
