import type { ComponentDoc } from './catalog';

/** Welcome entry; GenUXWelcome wraps the native Ant Design X component. */
export const welcomeComponents: ComponentDoc[] = [
  {
    slug: 'welcome',
    title: 'Welcome',
    summary:
      'The first lines of a conversation: a greeting, what a person can ask here and one possible action.',
    antdComponent: 'X Welcome',
    category: 'AI conversation',
    sourceUrl: 'https://x.ant.design/components/welcome/',
    whenToUse: [
      'Use Welcome at the top of a conversation that has no messages yet.',
      'Use the filled surface beside other content, and borderless when Welcome opens an empty page.',
      'Use an empty state when something is missing or a search finds nothing, and Alert when a person has to act.',
    ],
    examples: [
      {
        id: 'greeting',
        title: 'A greeting with one action',
        description:
          'icon takes a GenUX icon name or an element such as GenUXAvatar. extra holds one or two GenUX actions.',
        code: `import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWelcome from '../src/react/GenUXWelcome';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-welcome.css';

export default function Greeting() {
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXWelcome
        icon="chat-circle"
        title="Good morning, Elif"
        description="Ask about orders, stock or the plan for this week."
        extra={<GenUXButton fill="outline" text="What can I ask?" />}
      />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
      {
        id: 'start',
        title: 'An empty conversation',
        description: 'Welcome says what is possible and Prompts offers the first questions.',
        code: `import GenUXPrompts from '../src/react/GenUXPrompts';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXWelcome from '../src/react/GenUXWelcome';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-prompts.css';
import '../src/styles/genux-welcome.css';

export default function EmptyConversation() {
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXWelcome variant="borderless" icon="sparkle" title="How can I help?" />
      <GenUXPrompts label="Ready questions" items={[
        { key: 'late', label: 'Which orders are late today?' },
      ]} />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXWelcome renders the installed Ant Design X 2.9.0 Welcome with GenUX type, colours and spacing.',
    api: [
      {
        property: 'title',
        type: 'string',
        defaultValue: 'Required',
        description: 'The greeting, shown as a level 4 heading.',
      },
      {
        property: 'description',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'One or two sentences about what a person can ask here.',
      },
      {
        property: 'icon',
        type: 'GenUXIconName | ReactElement',
        defaultValue: '—',
        description: 'A GenUX icon or a finished element such as GenUXAvatar.',
      },
      {
        property: 'extra',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'One or two GenUX actions at the end of the title line.',
      },
      {
        property: 'variant',
        type: "'filled' | 'borderless'",
        defaultValue: "'filled'",
        description: 'A quiet surface, or no surface with the same type.',
      },
    ],
    nativeApi: [
      {
        property: 'Welcome.icon',
        type: 'ReactNode',
        defaultValue: '—',
        description:
          'Receives a GenUX icon or the given element. An image address as text is not offered, because it would have no useful alternative text.',
      },
      {
        property: 'Welcome.title / Welcome.description / Welcome.extra',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'Passed through; title is text only.',
      },
      {
        property: 'Welcome.variant',
        type: "'filled' | 'borderless'",
        defaultValue: "'filled'",
        description: 'Passed through unchanged.',
      },
      {
        property: 'Welcome.classNames / Welcome.styles',
        type: 'Record<SemanticType, …>',
        defaultValue: '—',
        description: 'Not offered; GenUX roles paint every part.',
      },
    ],
    accessibility: [
      'The title is a level 4 heading. Place Welcome under a level 3 heading, so the outline of the page has no gap.',
      'A GenUX icon is decorative and hidden from screen readers. Give GenUXAvatar its own name only when it adds information.',
      'Actions in extra come after the title in the reading order and keep their own names.',
    ],
    notes: [
      'In a narrow place the action moves under the title and the text moves under the icon.',
      'Welcome does not move focus. When the first message replaces it, keep focus in the message field.',
      'Do not promise what the service cannot do. The description names the subjects that really work.',
      'Import it from genux/genux. The base genux entry never loads Ant Design X.',
    ],
  },
];
