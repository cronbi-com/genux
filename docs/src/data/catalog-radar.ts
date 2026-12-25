import type { ComponentDoc } from './catalog';
export const radarComponent: ComponentDoc = {
  slug: 'radar',
  title: 'Radar',
  summary: 'Compare three or more measures on a shared scale.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://charts.ant.design/en/components/plots/radar',
  whenToUse: ['Compare three or more measures on a shared scale.'],
  examples: [
    {
      id: 'primary',
      title: 'First period',
      description: 'Compare three or more measures on a shared scale.',
      code: "import GenUXRadar from '../src/react/GenUXRadar';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXRadar\n        title={t('Service capacity')}\n        description={t('Compare three or more measures on a shared scale.')}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Second period',
      description: 'Keep labels unique and publish the exact values in the table.',
      code: "import GenUXRadar from '../src/react/GenUXRadar';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXRadar\n        title={t('Service capacity')}\n        description={t('Compare three or more measures on a shared scale.')}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Describe the unit shared by all axes. At least three axes are required.',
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
      description: 'Describe the unit shared by all axes. At least three axes are required.',
    },
  ],
  accessibility: ['Keep labels unique and publish the exact values in the table.'],
  notes: ['Local example data stays in this preview.'],
};
