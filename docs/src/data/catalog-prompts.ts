import type { ComponentDoc } from './catalog';

/** Prompts entry; GenUXPrompts wraps the native Ant Design X component. */
export const promptsComponents: ComponentDoc[] = [
  {
    slug: 'prompts',
    title: 'Prompts',
    summary: 'Ready questions that help a person start a conversation without typing.',
    antdComponent: 'X Prompts',
    category: 'AI conversation',
    sourceUrl: 'https://x.ant.design/components/prompts/',
    whenToUse: [
      'Use Prompts beside Welcome or above the message field, with three to six questions a person really asks.',
      'Add a description when the question alone does not say what comes back.',
      'Use Menu or links to move between pages, and ButtonGroup for actions that belong to a record.',
    ],
    examples: [
      {
        id: 'short',
        title: 'Short questions',
        description:
          'A question without a description is a GenUX button. onSelect gets the pressed question once.',
        code: `import { useState } from 'react';
import GenUXInput from '../src/react/GenUXInput';
import GenUXPrompts from '../src/react/GenUXPrompts';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-prompts.css';

export default function ShortQuestions() {
  const [question, setQuestion] = useState('');
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXPrompts
        label="You could ask"
        showLabel
        onSelect={prompt => setQuestion(prompt.label)}
        items={[
          { key: 'late', label: 'Which orders are late today?' },
          { key: 'returns', label: 'Show the open returns' },
        ]}
      />
      <GenUXInput
        aria-label="Your question"
        value={question}
        onChange={event => setQuestion(event.target.value)}
      />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
      {
        id: 'described',
        title: 'Questions with a description',
        description:
          'The icon, the question and the description form one button. disabled keeps an unavailable question visible.',
        code: `import GenUXPrompts from '../src/react/GenUXPrompts';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-prompts.css';

export default function DescribedQuestions() {
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXPrompts label="Tasks for today" items={[
        {
          key: 'plan',
          icon: 'calendar-blank',
          label: 'Plan the week',
          description: 'Deliveries and visits from Monday to Friday',
        },
        {
          key: 'payroll',
          icon: 'lock-simple',
          label: 'Check the payroll',
          description: 'Needs the finance role',
          disabled: true,
        },
      ]} />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
      {
        id: 'groups',
        title: 'Questions in groups',
        description: 'An item with its own items becomes a named group.',
        code: `import GenUXPrompts from '../src/react/GenUXPrompts';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-prompts.css';

export default function GroupedQuestions() {
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXPrompts label="Questions by subject" items={[
        {
          key: 'orders',
          label: 'Orders',
          items: [{ key: 'late', label: 'Which orders are late today?' }],
        },
        {
          key: 'team',
          label: 'Team',
          items: [{ key: 'away', label: 'Who is away this week?' }],
        },
      ]} />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXPrompts renders the installed Ant Design X 2.9.0 Prompts. The native list keeps the order; each question inside is a real button.',
    api: [
      {
        property: 'label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Name of the whole set for assistive technology.',
      },
      {
        property: 'showLabel',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Shows the name above the set.',
      },
      {
        property: 'items',
        type: '(GenUXPrompt | GenUXPromptGroup)[]',
        defaultValue: 'Required',
        description:
          'Questions with key, label, description, icon and disabled, or groups with key, label and items.',
      },
      {
        property: 'onSelect',
        type: '(prompt: GenUXPrompt) => void',
        defaultValue: '—',
        description: 'Runs once for each press of an enabled question.',
      },
      {
        property: 'orientation',
        type: "'horizontal' | 'vertical'",
        defaultValue: "'horizontal'",
        description: 'Side by side with new lines, or one below the other.',
      },
    ],
    nativeApi: [
      {
        property: 'Prompts.items',
        type: 'PromptsItemType[]',
        defaultValue: '—',
        description: 'Each native item holds one GenUX button in its icon slot.',
      },
      {
        property: 'Prompts.onItemClick',
        type: '(info: { data }) => void',
        defaultValue: '—',
        description:
          'Not used. The native item reacts to a pointer only; the button reports through onSelect.',
      },
      {
        property: 'Prompts.title',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'Replaced by label and showLabel, which add no heading to the page.',
      },
      {
        property: 'Prompts.vertical',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Set from orientation.',
      },
      {
        property: 'Prompts.wrap',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Always on, so no question hides behind a scroll edge.',
      },
      {
        property: 'Prompts.fadeIn / Prompts.fadeInLeft',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Not offered; questions appear at once.',
      },
    ],
    accessibility: [
      'Every question is a real button: Tab reaches it, Enter and Space press it. Native items react to a pointer only.',
      'The set and every group have a name, so a screen reader says where the questions belong.',
      'A disabled question cannot be pressed or reached with Tab. Say the reason in its description.',
    ],
    notes: [
      'Put the chosen text into the message field instead of sending it at once, so a person can change it first.',
      'Move focus to the field only when the person expects to type next.',
      'If one question in a set has a description, give all of them one, so the set looks even.',
      'Import it from genux/genux. The base genux entry never loads Ant Design X.',
    ],
  },
];
