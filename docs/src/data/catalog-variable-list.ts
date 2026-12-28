import type { ComponentDoc } from './catalog';
export const variableListComponent: ComponentDoc = {
  slug: 'variable-list',
  title: 'Variable list',
  summary: 'Insert names such as the order number into a template.',
  antdComponent: 'Composition: Tag and Alert',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/tag/',
  whenToUse: [
    'Place it beside the editor of a message template.',
    'Insert at the caret in the host; the list never touches the text.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Missing, used and insert',
      description: 'A press adds the name to the text; a used name can be added again.',
      code: `import { useState, useRef } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXInput from '../src/react/GenUXInput';
import GenUXVariableList from '../src/react/GenUXVariableList';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-variable-list.css';

export default function Example() {
  const { t } = useI18n();
  const [text, setText] = useState(() =>
    t('Hello {name}, your order is ready.', { name: '{{customer_name}}' }),
  );
  const field = useRef<HTMLDivElement>(null);
  const insert = (name: string) => {
    const area = field.current?.querySelector('textarea');
    const at = area?.selectionStart ?? text.length;
    setText(text.slice(0, at) + '{{' + name + '}}' + text.slice(area?.selectionEnd ?? at));
  };
  const used = [...text.matchAll(/{{(\\w+)}}/g)].map(match => match[1]!);
  return (
    <GenUXProvider appearance="docs">
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <div ref={field}>
          <GenUXInput.TextArea
            aria-label={t('Message text')}
            rows={3}
            value={text}
            onChange={event => setText(event.target.value)}
          />
        </div>
        <GenUXVariableList
          used={used}
          required={['order_number']}
          channelLabel={t('SMS')}
          onInsert={insert}
          variables={[
            { name: 'customer_name', label: t('Customer name'), sample: 'Deniz' },
            { name: 'order_number', label: t('Order number'), sample: '10428' },
          ]}
        />
      </GenUXFlex>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'locked',
      title: 'No text field yet',
      description: 'The list says why nothing can be inserted.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXVariableList from '../src/react/GenUXVariableList';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-variable-list.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXVariableList
        canInsert={false}
        used={[]}
        onInsert={() => {}}
        variables={[{ name: 'order_number', label: t('Order number'), sample: '10428' }]}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'variables',
      type: '{ name; label; sample? }[]',
      defaultValue: 'Required',
      description: 'The names a template may use.',
    },
    {
      property: 'required',
      type: 'string[]',
      defaultValue: '[]',
      description: 'Names the active channel cannot do without.',
    },
    {
      property: 'used',
      type: 'string[]',
      defaultValue: 'Required',
      description: 'Names the text already holds.',
    },
    {
      property: 'channelLabel',
      type: 'string',
      defaultValue: 'undefined',
      description: 'The active channel, printed with the missing names.',
    },
    {
      property: 'canInsert',
      type: 'boolean',
      defaultValue: 'true',
      description: 'False while there is no text field to insert into.',
    },
    {
      property: 'onInsert',
      type: '(name: string) => void',
      defaultValue: 'Required',
      description: 'Reports the chosen name.',
    },
  ],
  accessibility: ['A press does not take the focus from the text field, so its caret stays.'],
  notes: ['Pair it with a mentions field when names should also open while typing.'],
};
