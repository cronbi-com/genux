import type { ComponentDoc } from './catalog';
export const gaugeComponent: ComponentDoc = {
  slug: 'gauge',
  title: 'Gauge',
  summary: 'Read a percentage against a half dial.',
  antdComponent: 'Composition: native SVG and table',
  category: 'Data display',
  sourceUrl: 'https://charts.ant.design/en/components/plots/gauge',
  whenToUse: ['Read a percentage against a half dial.'],
  examples: [
    {
      id: 'primary',
      title: 'Low',
      description: 'Read a percentage against a half dial.',
      code: "import GenUXGauge from '../src/react/GenUXGauge';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXGauge\n        title={t('Service capacity')}\n        description={t('Read a percentage against a half dial.')}\n        percent={alt ? 80 : 45}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'High',
      description: 'Use a percentage between 0 and 100.',
      code: "import GenUXGauge from '../src/react/GenUXGauge';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXGauge\n        title={t('Service capacity')}\n        description={t('Read a percentage against a half dial.')}\n        percent={alt ? 80 : 45}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Explain what reaching 100 percent means for the dial.',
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
      description: 'Explain what reaching 100 percent means for the dial.',
    },
  ],
  accessibility: ['Use a percentage between 0 and 100.'],
  notes: ['Local example data stays in this preview.'],
};
