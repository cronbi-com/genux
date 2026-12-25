import type { ComponentDoc } from './catalog';
export const fileCardComponent: ComponentDoc = {
  slug: 'file-card',
  title: 'FileCard',
  summary: 'Display a file name, type and size before sharing.',
  antdComponent: 'Ant Design X · FileCard',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/file-card/',
  whenToUse: ['Display a file name, type and size before sharing.'],
  examples: [
    {
      id: 'primary',
      title: 'Document',
      description: 'Display a file name, type and size before sharing.',
      code: "import GenUXFileCard from '../src/react/GenUXFileCard';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXFileCard name={alt ? 'report.xlsx' : 'report.pdf'} byte={24576} />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Spreadsheet',
      description: 'Include the extension in the visible file name.',
      code: "import GenUXFileCard from '../src/react/GenUXFileCard';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXFileCard name={alt ? 'report.xlsx' : 'report.pdf'} byte={24576} />\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Pass the file size in bytes to let the card format its size.',
  api: [
    {
      property: 'name',
      type: 'string',
      defaultValue: 'Required',
      description: 'Include the extension in the visible file name.',
    },
    {
      property: 'byte',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Pass the file size in bytes to let the card format its size.',
    },
  ],
  accessibility: ['Include the extension in the visible file name.'],
  notes: ['Local example data stays in this preview.'],
};
