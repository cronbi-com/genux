import type { ComponentDoc } from './catalog';
export const radialBarComponent: ComponentDoc = {
  slug: 'radial-bar',
  title: 'RadialBar',
  summary: 'Compare amounts as concentric arcs from outside to inside.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://charts.ant.design/en/components/plots/radial-bar',
  whenToUse: ['Compare amounts as concentric arcs from outside to inside.'],
  examples: [
    {
      id: 'primary',
      title: 'First period',
      description: 'Compare amounts as concentric arcs from outside to inside.',
      code: "import GenUXRadialBar from '../src/react/GenUXRadialBar';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXRadialBar\n        title={t('Service capacity')}\n        description={t('Compare amounts as concentric arcs from outside to inside.')}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Second period',
      description: 'Keep labels unique and publish the exact values in the table.',
      code: "import GenUXRadialBar from '../src/react/GenUXRadialBar';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXRadialBar\n        title={t('Service capacity')}\n        description={t('Compare amounts as concentric arcs from outside to inside.')}\n        data={[\n          { label: t('North'), value: alt ? 80 : 45 },\n          { label: t('South'), value: 30 },\n          { label: t('West'), value: 25 },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Explain the ordering of the rings from the outside in.',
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
      description: 'Explain the ordering of the rings from the outside in.',
    },
  ],
  accessibility: ['Keep labels unique and publish the exact values in the table.'],
  notes: ['Local example data stays in this preview.'],
};
