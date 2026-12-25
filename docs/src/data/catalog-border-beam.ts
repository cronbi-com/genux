import type { ComponentDoc } from './catalog';
export const borderBeamComponent: ComponentDoc = {
  slug: 'border-beam',
  title: 'BorderBeam',
  summary: 'Highlight a short announcement along its edge.',
  antdComponent: 'BorderBeam',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/border-beam/',
  whenToUse: ['Highlight a short announcement along its edge.'],
  examples: [
    {
      id: 'primary',
      title: 'Single',
      description: 'Highlight a short announcement along its edge.',
      code: "import GenUXBorderBeam from '../src/react/GenUXBorderBeam';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXBorderBeam count={alt ? 2 : 1}>\n        <span className=\"genux-beam-content\">{t('Import complete')}</span>\n      </GenUXBorderBeam>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Double',
      description: 'Keep the announcement readable without motion.',
      code: "import GenUXBorderBeam from '../src/react/GenUXBorderBeam';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXBorderBeam count={alt ? 2 : 1}>\n        <span className=\"genux-beam-content\">{t('Import complete')}</span>\n      </GenUXBorderBeam>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription:
    'A positive duration sets the travel time in seconds. Reduced motion keeps the content still.',
  api: [
    {
      property: 'count',
      type: 'number',
      defaultValue: '1',
      description: 'Keep the announcement readable without motion.',
    },
    {
      property: 'duration',
      type: 'number',
      defaultValue: 'Ant Design',
      description:
        'A positive duration sets the travel time in seconds. Reduced motion keeps the content still.',
    },
  ],
  accessibility: ['Keep the announcement readable without motion.'],
  notes: ['Local example data stays in this preview.'],
};
