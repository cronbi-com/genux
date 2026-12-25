import type { ComponentDoc } from './catalog';
export const pieComponent: ComponentDoc = {
  slug: 'pie',
  title: 'Pie',
  summary: 'Compare the parts of one total.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://charts.ant.design/en/components/plots/pie',
  whenToUse: ['Compare the parts of one total.'],
  examples: [
    {
      id: 'primary',
      title: 'First period',
      description: 'Compare the parts of one total.',
      code: "import GenUXPie from '../src/react/GenUXPie';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXPie\n        title={t('Service capacity')}\n        description={t('Compare the parts of one total.')}\n        donut={alt}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Second period',
      description: 'Keep labels unique and publish the exact values in the table.',
      code: "import GenUXPie from '../src/react/GenUXPie';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXPie\n        title={t('Service capacity')}\n        description={t('Compare the parts of one total.')}\n        donut={alt}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Enable the central cutout to draw a ring. The total must be positive.',
  api: [
    {
      property: 'data',
      type: 'Datum[]',
      defaultValue: 'Required',
      description: 'Keep labels unique and publish the exact values in the table.',
    },
    {
      property: 'donut',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Enable the central cutout to draw a ring. The total must be positive.',
    },
  ],
  accessibility: ['Keep labels unique and publish the exact values in the table.'],
  notes: ['Local example data stays in this preview.'],
};
