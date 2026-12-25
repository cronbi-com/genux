import { useState } from 'react';
import GenUXConversations from './GenUXConversations';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  const [active, setActive] = useState('a');
  const [items, setItems] = useState([
    { key: 'a', label: t('Draft details'), group: t('Today') },
    { key: 'b', label: t('Import progress'), group: t('Yesterday') },
  ]);
  return (
    <div className="genux-reply-example">
      <GenUXConversations
        activeKey={active}
        onActiveChange={setActive}
        groupable={alt}
        items={items}
        menu={item => ({
          items: [{ key: 'remove', label: t('Remove') }],
          onClick: () => setItems(list => list.filter(row => row.key !== item.key)),
        })}
      />
      <p role="status">
        {items.find(row => row.key === active)?.label ?? t('Choose a conversation')}
      </p>
    </div>
  );
}
export default function ConversationsDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Conversations">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'List'],
            ['second', 'Grouped'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="conversations-primary" title={t('List')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="conversations-alternate" title={t('Grouped')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
