import type { ComponentDoc } from './catalog';
export const appComponent: ComponentDoc = {
  slug: 'app',
  title: 'App',
  summary: 'Share message and modal services inside a feedback scope.',
  antdComponent: 'App',
  category: 'Layers',
  sourceUrl: 'https://ant.design/components/app/',
  whenToUse: ['Share message and modal services inside a feedback scope.'],
  examples: [
    {
      id: 'primary',
      title: 'Message',
      description: 'Share message and modal services inside a feedback scope.',
      code: "import GenUXApp, { useGenUXApp } from '../src/react/GenUXApp';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction ServiceButton({ modal }: { modal: boolean }) {\n  const { t } = useI18n();\n  const api = useGenUXApp();\n  return (\n    <GenUXButton\n      text={t('Show result')}\n      onClick={() => {\n        if (modal) api.modal.info({ title: t('Import complete') });\n        else void api.message.success(t('Import complete'));\n      }}\n    />\n  );\n}\nfunction Sample({ alt }: { alt: boolean }) {\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXApp>\n        <ServiceButton modal={alt} />\n      </GenUXApp>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={false} />\n    </GenUXProvider>\n  );\n}",
    },
    {
      id: 'alternate',
      title: 'Modal',
      description: 'Use the context hook inside the application boundary.',
      code: "import GenUXApp, { useGenUXApp } from '../src/react/GenUXApp';\nimport GenUXButton from '../src/react/GenUXButton';\nimport { useI18n } from '../src/react/useI18n';\nimport GenUXProvider from '../src/react/GenUXProvider';\nimport '../src/styles/genux-status.css';\nfunction ServiceButton({ modal }: { modal: boolean }) {\n  const { t } = useI18n();\n  const api = useGenUXApp();\n  return (\n    <GenUXButton\n      text={t('Show result')}\n      onClick={() => {\n        if (modal) api.modal.info({ title: t('Import complete') });\n        else void api.message.success(t('Import complete'));\n      }}\n    />\n  );\n}\nfunction Sample({ alt }: { alt: boolean }) {\n  return (\n    <div className=\"genux-status-example\">\n      <GenUXApp>\n        <ServiceButton modal={alt} />\n      </GenUXApp>\n    </div>\n  );\n}\nexport default function Example() {\n  return (\n    <GenUXProvider appearance=\"docs\">\n      <Sample alt={true} />\n    </GenUXProvider>\n  );\n}",
    },
  ],
  apiDescription: 'Configure the message service used by descendants calling useGenUXApp.',
  api: [
    {
      property: 'children',
      type: 'ReactNode',
      defaultValue: 'Required',
      description: 'Use the context hook inside the application boundary.',
    },
    {
      property: 'message',
      type: 'AppProps["message"]',
      defaultValue: 'undefined',
      description:
        'Configure the message service used by descendants calling useGenUXApp. Messages open at the bottom center; set top to place them at the top.',
    },
  ],
  accessibility: ['Use the context hook inside the application boundary.'],
  notes: ['Local example data stays in this preview.'],
};
