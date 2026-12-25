import type { ComponentDoc } from './catalog';
export const codeHighlighterComponent: ComponentDoc = {
  slug: 'code-highlighter',
  title: 'CodeHighlighter',
  summary: 'Show source code with syntax highlighting and a copy action.',
  antdComponent: 'Ant Design X · CodeHighlighter',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/code-highlighter/',
  whenToUse: ['Show source code with syntax highlighting and a copy action.'],
  examples: [
    {
      id: 'primary',
      title: 'JavaScript',
      description: 'Show source code with syntax highlighting and a copy action.',
      code: "import GenUXCodeHighlighter from '../src/react/GenUXCodeHighlighter';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXCodeHighlighter lang={alt ? 'json' : 'javascript'}>\n        {alt ? '{\"total\": 42}' : 'const total = 42;'}\n      </GenUXCodeHighlighter>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'JSON',
      description: 'Keep the original source text selectable.',
      code: "import GenUXCodeHighlighter from '../src/react/GenUXCodeHighlighter';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXCodeHighlighter lang={alt ? 'json' : 'javascript'}>\n        {alt ? '{\"total\": 42}' : 'const total = 42;'}\n      </GenUXCodeHighlighter>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription:
    'The copy button writes the original string to the clipboard and announces the result.',
  api: [
    {
      property: 'lang',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Keep the original source text selectable.',
    },
    {
      property: 'children',
      type: 'string',
      defaultValue: 'Required',
      description:
        'The copy button writes the original string to the clipboard and announces the result.',
    },
  ],
  accessibility: ['Keep the original source text selectable.'],
  notes: ['Local example data stays in this preview.'],
};
