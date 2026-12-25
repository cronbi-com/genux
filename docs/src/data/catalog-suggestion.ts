import type { ComponentDoc } from './catalog';
export const suggestionComponent: ComponentDoc = {
  slug: 'suggestion',
  title: 'Suggestion',
  summary:
    'Offer commands while someone is writing. The list opens on a trigger character, changes nothing by itself, and a command is always an explicit choice.',
  antdComponent: 'Suggestion (Ant Design X)',
  category: 'AI conversation',
  sourceUrl: 'https://x.ant.design/components/suggestion',
  whenToUse: [
    'When a composer supports a small set of repeatable commands, such as summarize or translate.',
    'When a command has variants worth grouping, so one list can stay short and still be complete.',
    'Use Prompts for questions offered before writing starts, and AutoComplete for completing a value rather than running a command.',
  ],
  examples: [
    {
      id: 'commands',
      title: 'Suggest a command while writing',
      description:
        'Typing the trigger opens the list; the draft is untouched until a command is chosen. The host receives the command and decides what the composer holds next.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import GenUXSuggestion, { type GenUXSuggestionItem } from '../src/react/GenUXSuggestion';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-composer.css';

export default function Example({ trigger = '/' }: { trigger?: string } = {}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState('');
  const [chosen, setChosen] = useState<string>();
  const commands: readonly GenUXSuggestionItem[] = [
    { value: 'summarize', label: t('Summarize the record'), detail: t('Three sentences at most') },
    {
      value: 'review',
      label: t('Ask for a review'),
      detail: t('Names the open sections'),
      children: [
        { value: 'review-design', label: t('Design review') },
        { value: 'review-release', label: t('Release review') },
      ],
    },
  ];

  return (
    <GenUXProvider appearance="docs">
      <GenUXXProvider>
        <div className="genux-suggestion-example">
          <GenUXSuggestion
            label={t('Message')}
            value={draft}
            onChange={setDraft}
            onSubmit={() => setDraft('')}
            items={commands}
            trigger={trigger}
            placeholder={t('Write a message, or start with a command')}
            onCommand={(item) => {
              setChosen(item.label);
              setDraft(item.label + ' ');
            }}
          />
          <p>
            {chosen
              ? t('Chosen command: {command}', { command: chosen })
              : t('No command chosen yet. Opening the list changes nothing.')}
          </p>
        </div>
      </GenUXXProvider>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXSuggestion composes Ant Design X Suggestion around GenUXSender, so a composer and its command list share one contract. Every GenUXSender property is accepted except the key handler and the footer, which the suggestion wiring owns.',
  api: [
    {
      property: 'items',
      type: 'readonly GenUXSuggestionItem[]',
      defaultValue: 'Required',
      description:
        'Commands with a stable value, a readable label, an optional detail line and optional children for variants. Only a supplied command can be reported back.',
    },
    {
      property: 'trigger',
      type: 'string',
      defaultValue: "'/'",
      description:
        'The character that opens the list while writing. The guidance text names the current character, so it never has to be guessed.',
    },
    {
      property: 'onCommand',
      type: '(item: GenUXSuggestionItem) => void',
      defaultValue: 'undefined',
      description:
        'Called once per explicit choice, with the chosen command. Opening or dismissing the list reports nothing.',
    },
    {
      property: 'Every GenUXSender property',
      type: 'GenUXSenderProps',
      defaultValue: 'See Sender',
      description:
        'The label, draft, submit contract, sending state and read-only presentation come from GenUXSender unchanged. onKeyDown and footer are owned by the suggestion wiring.',
    },
  ],
  nativeApi: [
    {
      property: 'items',
      type: 'SuggestionItem[] | ((info) => SuggestionItem[])',
      defaultValue: 'Mapped from items',
      description:
        'Native command data, rendered as a cascading list. GenUX maps labels and detail lines and keeps the values serializable.',
    },
    {
      property: 'children',
      type: '(props: RenderChildrenProps) => ReactElement',
      defaultValue: 'GenUXSender',
      description:
        'Native render prop supplying onTrigger, onKeyDown and the open state. GenUX wires them to the composer instead of exposing them.',
    },
    {
      property: 'onSelect',
      type: '(value: string, info: SuggestionItem[]) => void',
      defaultValue: 'GenUX handler',
      description:
        'Native explicit selection. GenUX resolves the value back to the supplied command before calling the host.',
    },
    {
      property: 'block / classNames.popup',
      type: 'boolean / string',
      defaultValue: 'true / contained popup',
      description:
        'The list spans the composer width and uses the shared popup styling, so the commands stay readable at narrow widths.',
    },
  ],
  accessibility: [
    'The composer keeps its visible label and guidance; the command list is an addition, never a replacement for the field’s name.',
    'Native arrow keys move through the commands, Right opens a group of variants, Enter chooses and Escape dismisses the list.',
    'Each command row keeps a 48 px target and shows its detail line as text, so a command is recognizable without colour.',
    'Opening the list never alters the draft, so a dismissed list leaves the message exactly as it was.',
  ],
  notes: [
    'Examples use local commands. Nothing is summarized, translated or requested.',
    'Choosing a command reports it; what the composer then holds is deliberately the host’s decision, because only the host knows whether a command replaces or extends the draft.',
    'Only this documentation route loads the composer stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
