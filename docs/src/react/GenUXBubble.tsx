import { Bubble } from './conversation-x.js';
import type { ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXBubbleProps = {
  speaker: 'user' | 'assistant';
  name?: string;
  text: string;
  streaming?: boolean;
  footer?: ReactNode;
};
export type GenUXMessage = GenUXBubbleProps & { key: string };
export type GenUXBubbleListProps = {
  label: string;
  items: readonly GenUXMessage[];
  autoScroll?: boolean;
  emptyText?: ReactNode;
};

function message(
  { speaker, name, text, streaming = false, footer }: GenUXBubbleProps,
  fallback: string,
) {
  const user = speaker === 'user';
  return {
    placement: user ? ('end' as const) : ('start' as const),
    variant: user ? ('filled' as const) : ('outlined' as const),
    header: <strong>{name || fallback}</strong>,
    content: text,
    streaming,
    contentRender: (value: string) => (
      <span className="genux-message-text" aria-busy={streaming}>
        {value}
      </span>
    ),
    footer,
  };
}

function Message(props: GenUXBubbleProps) {
  const { t } = useI18n();
  return (
    <div className="genux-messages">
      <Bubble {...message(props, t(props.speaker === 'user' ? 'You' : 'Assistant'))} />
    </div>
  );
}
function List({ label, items, autoScroll = false, emptyText }: GenUXBubbleListProps) {
  const { t } = useI18n();
  return (
    <div className="genux-messages" role="group" aria-label={label}>
      {items.length ? (
        <Bubble.List
          autoScroll={autoScroll}
          items={items.map(item => ({
            key: item.key,
            role: item.speaker === 'user' ? 'user' : 'ai',
            ...message(item, t(item.speaker === 'user' ? 'You' : 'Assistant')),
          }))}
        />
      ) : (
        (emptyText ?? t('No messages yet'))
      )}
    </div>
  );
}
export default Object.assign(Message, { List });
