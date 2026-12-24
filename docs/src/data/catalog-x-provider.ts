import type { ComponentDoc } from './catalog';

/** XProvider entry; GenUXXProvider wraps the native Ant Design X component. */
export const xProviderComponents: ComponentDoc[] = [
  {
    slug: 'x-provider',
    title: 'XProvider',
    summary:
      'One place for the theme, the language and the shared defaults of every conversation component.',
    antdComponent: 'X XProvider',
    category: 'AI conversation',
    sourceUrl: 'https://x.ant.design/components/x-provider/',
    whenToUse: [
      'Put one XProvider around a conversation: Welcome, Prompts, Think, and the message list and field beside them.',
      'Use messages to replace a single built-in word, such as the name of a new conversation. All other words keep the page language.',
      'Keep GenUXProvider above it. That one owns mode, size and colours for the whole page; a page without conversation parts needs no XProvider.',
    ],
    examples: [
      {
        id: 'shared',
        title: 'One theme for the conversation',
        description:
          'The parts inside take mode, size and colours from GenUXProvider and the language from the page.',
        code: `import GenUXPrompts from '../src/react/GenUXPrompts';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWelcome from '../src/react/GenUXWelcome';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-prompts.css';
import '../src/styles/genux-welcome.css';

export default function ConversationStart() {
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXWelcome icon="chat-circle" title="How can I help?" />
      <GenUXPrompts label="Ready questions" items={[
        { key: 'late', label: 'Which orders are late today?' },
        { key: 'week', label: 'Summarise this week' },
      ]} />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
      {
        id: 'words',
        title: 'Built-in words in the page language',
        description:
          'useGenUXXText reads the words of one Ant Design X component, so a GenUX button can carry the same name.',
        code: `import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider, { useGenUXXText } from '../src/react/GenUXXProvider';

function NewConversation() {
  return <GenUXButton text={useGenUXXText('Conversations').create} />;
}

export default function OwnWords() {
  return <GenUXProvider appearance="docs">
    <GenUXXProvider messages={{ Conversations: { create: 'New question' } }}>
      <NewConversation />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXXProvider renders the installed Ant Design X 2.9.0 XProvider. It adds the language and leaves the theme to GenUXProvider.',
    api: [
      {
        property: 'children',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'The conversation. Every Ant Design X part inside shares the settings.',
      },
      {
        property: 'messages',
        type: 'GenUXXMessages',
        defaultValue: '—',
        description:
          'Own words by component: Conversations, Sender, Actions, Bubble, Mermaid and Folder. A missing word keeps the page language.',
      },
      {
        property: 'bubble / sender / prompts / think / welcome / …',
        type: '{ className, classNames, style, styles }',
        defaultValue: '—',
        description: 'Shared defaults for one Ant Design X component, passed on unchanged.',
      },
      {
        property: 'useGenUXXText(name)',
        type: '(name: GenUXXTextName) => words',
        defaultValue: 'English outside a provider',
        description: 'The words of one component from the nearest GenUXXProvider.',
      },
    ],
    nativeApi: [
      {
        property: 'XProvider.locale',
        type: 'Locale',
        defaultValue: 'English',
        description:
          'Always set: the Ant Design words and the Ant Design X words of the page language together.',
      },
      {
        property: 'XProvider.theme',
        type: 'ThemeConfig',
        defaultValue: 'inherited',
        description:
          'Not offered. The theme comes from GenUXProvider, so a conversation never looks different from its page.',
      },
      {
        property: 'XProvider.direction / XProvider.prefixCls / …',
        type: 'ConfigProvider props',
        defaultValue: 'inherited',
        description: 'Not offered. GenUXProvider and the page own these settings.',
      },
    ],
    accessibility: [
      'The provider adds no element and no Tab stop.',
      'Built-in names for buttons and messages follow the page language, so a screen reader does not switch language inside a conversation.',
      'A replaced word becomes the name of the button. Keep it short and say what the button does.',
    ],
    notes: [
      'Ant Design X 2.9.0 brings English and Chinese words only. The Turkish words come from the GenUX message catalog.',
      'A language change keeps typed text, open steps and focus.',
      'Use one provider for each conversation. An inner provider starts again from the page language and its own settings.',
      'Import it from genux/genux. The base genux entry never loads Ant Design X.',
    ],
  },
];
