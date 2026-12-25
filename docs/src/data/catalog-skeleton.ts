import type { ComponentDoc } from './catalog';
export const skeletonComponent: ComponentDoc = {
  slug: 'skeleton',
  title: 'Skeleton',
  summary: 'Reserve space while a record loads.',
  antdComponent: 'Skeleton',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/skeleton/',
  whenToUse: ['Reserve space while a record loads.'],
  examples: [
    {
      id: 'primary',
      title: 'Loading',
      description: 'Reserve space while a record loads.',
      code: "import GenUXSkeleton from '../src/react/GenUXSkeleton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXSkeleton loading={!alt} paragraph={{ rows: 3 }} avatar>\n        <p>{t('Draft details')}</p>\n      </GenUXSkeleton>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Ready',
      description: 'Keep the replacement content in the same reading position.',
      code: "import GenUXSkeleton from '../src/react/GenUXSkeleton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXSkeleton loading={!alt} paragraph={{ rows: 3 }} avatar>\n        <p>{t('Draft details')}</p>\n      </GenUXSkeleton>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Turn off active to display a still placeholder while waiting for content.',
  api: [
    {
      property: 'loading',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Keep the replacement content in the same reading position.',
    },
    {
      property: 'active',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Turn off active to display a still placeholder while waiting for content.',
    },
  ],
  accessibility: ['Keep the replacement content in the same reading position.'],
  notes: ['Local example data stays in this preview.'],
};
