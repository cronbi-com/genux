import type { ComponentDoc } from './catalog';
export const attachmentsComponent: ComponentDoc = {
  slug: 'attachments',
  title: 'Attachments',
  summary: 'Review selected files before sending a message.',
  antdComponent: 'Ant Design X · Attachments',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/attachments/',
  whenToUse: ['Review selected files before sending a message.'],
  examples: [
    {
      id: 'primary',
      title: 'One file',
      description: 'Review selected files before sending a message.',
      code: "import { useState } from 'react';\nimport GenUXAttachments from '../src/react/GenUXAttachments';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport type { UploadFile } from 'antd';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [files, setFiles] = useState<UploadFile[]>([]);\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXAttachments\n        maxCount={alt ? 3 : 1}\n        multiple={alt}\n        items={alt ? files : files.slice(-1)}\n        onChange={({ fileList }) => setFiles(fileList)}\n      >\n        <GenUXButton text={t('Choose files')} />\n      </GenUXAttachments>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Three files',
      description: 'Keep uploads local until the user chooses to send.',
      code: "import { useState } from 'react';\nimport GenUXAttachments from '../src/react/GenUXAttachments';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport type { UploadFile } from 'antd';\nimport '../src/styles/genux-reply.css';\nfunction Sample({ alt }: { alt: boolean }) {\n  const { t } = useI18n();\n  const [files, setFiles] = useState<UploadFile[]>([]);\n  return (\n    <div className=\"genux-reply-example\">\n      <GenUXAttachments\n        maxCount={alt ? 3 : 1}\n        multiple={alt}\n        items={alt ? files : files.slice(-1)}\n        onChange={({ fileList }) => setFiles(fileList)}\n      >\n        <GenUXButton text={t('Choose files')} />\n      </GenUXAttachments>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'The default blocks automatic uploads. Supply an upload handler to send files.',
  api: [
    {
      property: 'maxCount',
      type: 'number',
      defaultValue: 'undefined',
      description: 'Keep uploads local until the user chooses to send.',
    },
    {
      property: 'beforeUpload',
      type: 'AttachmentsProps["beforeUpload"]',
      defaultValue: '() => false',
      description: 'The default blocks automatic uploads. Supply an upload handler to send files.',
    },
  ],
  accessibility: ['Keep uploads local until the user chooses to send.'],
  notes: ['Local example data stays in this preview.'],
};
