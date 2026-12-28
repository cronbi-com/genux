import { useState, useRef } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXInput from './GenUXInput';
import GenUXVariableList from './GenUXVariableList';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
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
  const used = [...text.matchAll(/{{(\w+)}}/g)].map(match => match[1]!);
  return (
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
  );
}

function LockedExample() {
  const { t } = useI18n();

  return (
    <GenUXVariableList
      canInsert={false}
      used={[]}
      onInsert={() => {}}
      variables={[{ name: 'order_number', label: t('Order number'), sample: '10428' }]}
    />
  );
}

export default function VariableListDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="variable-list-basic" title={t('Missing, used and insert')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="variable-list-locked" title={t('No text field yet')}>
        <LockedExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
