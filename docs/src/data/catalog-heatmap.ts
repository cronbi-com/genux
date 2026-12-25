import type { ComponentDoc } from './catalog';
export const heatmapComponent: ComponentDoc = {
  slug: 'heatmap',
  title: 'Heatmap',
  summary: 'Compare values at row and column intersections.',
  antdComponent: 'Composition: native table',
  category: 'Data display',
  sourceUrl: 'https://charts.ant.design/en/components/plots/heatmap',
  whenToUse: ['Compare values at row and column intersections.'],
  examples: [
    {
      id: 'primary',
      title: 'First period',
      description: 'Compare values at row and column intersections.',
      code: "import GenUXHeatmap from '../src/react/GenUXHeatmap';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXHeatmap\n        title={t('Service capacity')}\n        description={t('Compare values at row and column intersections.')}\n        columns={[t('Morning'), t('Evening')]}\n        rows={[\n          { label: t('North'), values: alt ? [80, 45] : [40, 75] },\n          { label: t('South'), values: [50, 30] },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Second period',
      description: 'Keep labels unique and publish the exact values in the table.',
      code: "import GenUXHeatmap from '../src/react/GenUXHeatmap';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-chart.css';\nimport '../src/styles/genux-polar.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-polar-example\">\n      <GenUXHeatmap\n        title={t('Service capacity')}\n        description={t('Compare values at row and column intersections.')}\n        columns={[t('Morning'), t('Evening')]}\n        rows={[\n          { label: t('North'), values: alt ? [80, 45] : [40, 75] },\n          { label: t('South'), values: [50, 30] },\n        ]}\n      />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Provide one distinct header for each value in every row.',
  api: [
    {
      property: 'rows',
      type: 'HeatmapRow[]',
      defaultValue: 'Required',
      description: 'Keep labels unique and publish the exact values in the table.',
    },
    {
      property: 'columns',
      type: 'readonly string[]',
      defaultValue: 'Required',
      description: 'Provide one distinct header for each value in every row.',
    },
  ],
  accessibility: ['Keep labels unique and publish the exact values in the table.'],
  notes: ['Local example data stays in this preview.'],
};
