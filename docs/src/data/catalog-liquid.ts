import type { ComponentDoc } from './catalog';
export const liquidComponent: ComponentDoc = {
  slug: 'liquid',
  title: 'Liquid',
  summary: 'Show how much of a target has been reached.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://charts.ant.design/en/components/plots/liquid',
  whenToUse: ['Show how much of a target has been reached.'],
  examples: [
    {
      id: 'primary',
      title: 'Low',
      description: 'Show how much of a target has been reached.',
      code: "import GenUXLiquid from '../src/react/GenUXLiquid';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXLiquid\n        title={t('Service capacity')}\n        description={t('Show how much of a target has been reached.')}\n        percent={alt ? 80 : 45}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'High',
      description: 'Use a percentage between 0 and 100.',
      code: "import GenUXLiquid from '../src/react/GenUXLiquid';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXLiquid\n        title={t('Service capacity')}\n        description={t('Show how much of a target has been reached.')}\n        percent={alt ? 80 : 45}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Name the capacity represented by the full container.',
  api: [
    {
      property: 'percent',
      type: 'number',
      defaultValue: 'Required',
      description: 'Use a percentage between 0 and 100.',
    },
    {
      property: 'description',
      type: 'string',
      defaultValue: 'Required',
      description: 'Name the capacity represented by the full container.',
    },
  ],
  accessibility: ['Use a percentage between 0 and 100.'],
  notes: ['Local example data stays in this preview.'],
};
