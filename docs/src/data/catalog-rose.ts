import type { ComponentDoc } from './catalog';
export const roseComponent: ComponentDoc = {
  slug: 'rose',
  title: 'Rose',
  summary: 'Compare magnitudes using equal angles and variable radii.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://charts.ant.design/en/components/plots/rose',
  whenToUse: ['Compare magnitudes using equal angles and variable radii.'],
  examples: [
    {
      id: 'primary',
      title: 'First period',
      description: 'Compare magnitudes using equal angles and variable radii.',
      code: "import GenUXRose from '../src/react/GenUXRose';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXRose\n        title={t('Service capacity')}\n        description={t('Compare magnitudes using equal angles and variable radii.')}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Second period',
      description: 'Keep labels unique and publish the exact values in the table.',
      code: "import GenUXRose from '../src/react/GenUXRose';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXRose\n        title={t('Service capacity')}\n        description={t('Compare magnitudes using equal angles and variable radii.')}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription:
    'Explain the unit of the radius. The longest radius represents the maximum value.',
  api: [
    {
      property: 'data',
      type: 'Datum[]',
      defaultValue: 'Required',
      description: 'Keep labels unique and publish the exact values in the table.',
    },
    {
      property: 'description',
      type: 'string',
      defaultValue: 'Required',
      description:
        'Explain the unit of the radius. The longest radius represents the maximum value.',
    },
  ],
  accessibility: ['Keep labels unique and publish the exact values in the table.'],
  notes: ['Local example data stays in this preview.'],
};
