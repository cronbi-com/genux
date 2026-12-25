import type { ComponentDoc } from './catalog';
export const mentionsComponent: ComponentDoc = {
  slug: 'mentions',
  title: 'Mentions',
  summary:
    'Tag a person or a topic inside free text. The typed text stays immediate, and a tag is inserted only on an explicit choice.',
  antdComponent: 'Mentions',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/mentions/',
  whenToUse: [
    'For a note or comment where naming a person is part of the sentence rather than a separate field.',
    'When the set of people is known and recognizable by name; use a Select when the choice is the whole value.',
    'Keep the notification rule in the host. Tagging someone is text, not a promise that a message was sent.',
  ],
  examples: [
    {
      id: 'note',
      title: 'Tag someone in a note',
      description:
        'The caller owns the text. Typing the opening character offers names; choosing one inserts it and reports the person once. Nothing is notified, and the draft is never rewritten.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMentions, { type GenUXMentionOption } from '../src/react/GenUXMentions';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-mentions.css';

export default function Example({ prefix = '@' }: { prefix?: string } = {}) {
  const { t } = useI18n();
  const [note, setNote] = useState('');
  const [tagged, setTagged] = useState<readonly string[]>([]);
  const people: readonly GenUXMentionOption[] = [
    { value: 'ayse', label: t('Ayşe'), detail: t('Design review') },
    { value: 'mehmet', label: t('Mehmet'), detail: t('Release quality') },
    { value: 'archive', label: t('Archive team'), detail: t('Not available yet'), disabled: true },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-mentions-example">
        <GenUXMentions
          label={t('Review note')}
          value={note}
          onChange={setNote}
          options={people}
          prefix={prefix}
          maxLength={280}
          placeholder={t('Describe what still needs a decision')}
          help={t('Tagging someone here notifies nobody in this local example.')}
          onMention={(option) => setTagged((list) => [...new Set([...list, option.label])])}
        />
        <p>
          {tagged.length
            ? t('Tagged so far: {names}', { names: tagged.join(', ') })
            : t('Nobody tagged yet')}
        </p>
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'validation',
      title: 'Guidance and validation',
      description:
        'Validation is a host rule. An error links to its own field and is announced; a read-only note keeps its text and its explanation readable.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXMentions, { type GenUXMentionOption } from '../src/react/GenUXMentions';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-mentions.css';

export default function Example() {
  const { t } = useI18n();
  const people: readonly GenUXMentionOption[] = [
    { value: 'ayse', label: t('Ayşe') },
    { value: 'mehmet', label: t('Mehmet') },
  ];

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-mentions-example">
        <GenUXMentions
          label={t('Handover note')}
          value=""
          onChange={() => {}}
          options={people}
          error={t('Write at least one sentence before handing the record over.')}
        />
        <GenUXMentions
          label={t('Locked note')}
          value={t('This record is archived.')}
          onChange={() => {}}
          options={people}
          disabled
          help={t('Archived records keep their notes read-only.')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXMentions wraps installed native Ant Design Mentions. It owns local filtering, the readable option presentation and the field feedback; the caller owns the text, the people data and any notification.',
  api: [
    {
      property: 'id / label',
      type: 'string / string',
      defaultValue: 'Generated / Required',
      description:
        'Stable field identity and a visible associated label. Guidance, validation and feedback share this identity.',
    },
    {
      property: 'value / onChange',
      type: 'string / (value: string) => void',
      defaultValue: 'Required',
      description:
        'The controlled text, updated immediately while typing, pasting and choosing a tag. GenUX never rewrites the draft.',
    },
    {
      property: 'options',
      type: 'readonly GenUXMentionOption[]',
      defaultValue: 'Required',
      description:
        'Unique values without a space, a readable label, an optional detail line and a disabled state. Search matches the value, the label and the detail without case or accent sensitivity.',
    },
    {
      property: 'prefix',
      type: 'string',
      defaultValue: "'@'",
      description:
        'The character that opens the list. Use a different character for topics; the same field can only open on one.',
    },
    {
      property: 'onMention',
      type: '(option: GenUXMentionOption) => void',
      defaultValue: 'undefined',
      description:
        'Called once per explicit, available choice. Typing a name by hand never reports a mention, and an unavailable option is never reported.',
    },
    {
      property: 'rows / maxLength',
      type: 'number / number',
      defaultValue: '3 / undefined',
      description:
        'Visible height of the field and an optional character limit. The field stays resizable vertically.',
    },
    {
      property: 'placeholder / help / error / status',
      type: 'string / string / string / error | warning',
      defaultValue: 'undefined',
      description:
        'A short example, linked guidance and host validation. A placeholder is never the only label.',
    },
    {
      property: 'disabled',
      type: 'boolean',
      defaultValue: 'ConfigProvider value or false',
      description: 'Disables editing and tagging while the current text stays readable.',
    },
  ],
  nativeApi: [
    {
      property: 'prefix / split',
      type: 'string | string[] / string',
      defaultValue: "'@' / ' '",
      description:
        'Native trigger character and the separator inserted after a tag. GenUX passes the configured prefix unchanged.',
    },
    {
      property: 'filterOption / onSearch',
      type: 'false | function / (text, prefix) => void',
      defaultValue: 'false (GenUX)',
      description:
        'Native filtering is disabled because GenUX already filters the supplied options; onSearch only carries the current query.',
    },
    {
      property: 'onSelect',
      type: '(option, prefix) => void',
      defaultValue: 'GenUX handler',
      description:
        'Native explicit selection. GenUX resolves the chosen person and ignores anything unavailable.',
    },
    {
      property: 'notFoundContent / getPopupContainer',
      type: 'ReactNode / function',
      defaultValue: 'Status text / contained',
      description:
        'An empty list explains itself instead of offering a fake row, and the popup is contained by the field wrapper.',
    },
  ],
  accessibility: [
    'The visible label names the text area. Guidance, validation and feedback stay associated with the same mounted field.',
    'Native arrow keys move through the offered names, Enter chooses one and Escape dismisses the list. Composition with an input method never becomes an accidental choice.',
    'Each offered row keeps a 48 px target and shows the person’s role as text, so a name is recognizable without colour.',
    'An empty result keeps the typed text usable and says so in a status message rather than silently closing the list.',
  ],
  notes: [
    'Examples use local people data. No message is sent, no permission is granted and no request is made.',
    'A tag is plain text in the value. Resolving a tag to an account, and deciding who is notified, belongs to the host.',
    'Only this documentation route loads the Mentions stylesheet. No Storybook approval or new GenUX decision is implied.',
  ],
};
