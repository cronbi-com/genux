import type { ComponentDoc } from './catalog';
export const bubbleComponent: ComponentDoc = {
  slug: 'bubble',
  title: 'Bubble',
  summary: 'Show who said what, follow a reply as it arrives and inspect the records behind it.',
  antdComponent: 'Ant Design X · Bubble',
  category: 'AI interfaces',
  sourceUrl: 'https://x.ant.design/components/bubble/',
  whenToUse: [
    'Use a single bubble for a reply or a list for a conversation.',
    'Place references and visible task updates below the message they support.',
  ],
  examples: [
    {
      id: 'conversation',
      title: 'Order conversation',
      description: 'Add a follow-up without replacing the previous messages.',
      code: `import { useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXBubble from '../src/react/GenUXBubble';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';

export default function Example({
  variant = 'outlined',
  shape = 'default',
  placement = 'start',
  avatars = 'off',
}: {
  variant?: 'outlined' | 'filled' | 'borderless' | 'shadow';
  shape?: 'default' | 'round' | 'corner';
  placement?: 'start' | 'end';
  avatars?: 'off' | 'on';
} = {}) {
  const { t } = useI18n();
  const [more, setMore] = useState(false);
  const messages = [
    { key: 'ask', speaker: 'user', text: t('Can I pick up order GX-284 today?') },
    {
      key: 'reply',
      speaker: 'assistant',
      text: t('Yes. Your parcel is at the Moda branch until 18:00.'),
    },
    { key: 'code', speaker: 'user', text: t('What should I bring?') },
    {
      key: 'answer',
      speaker: 'assistant',
      text: t('Show the pickup code in your order details.'),
    },
  ] as const;

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXBubble.List
            label={t('Order conversation')}
            items={(more ? messages : messages.slice(0, 2)).map((message) => ({
              ...message,
              shape,
              avatar:
                avatars === 'on' ? (
                  <strong aria-hidden="true">
                    {t(message.speaker === 'user' ? 'You' : 'Assistant').slice(0, 1)}
                  </strong>
                ) : undefined,
              ...(message.speaker === 'assistant' ? { placement, variant } : {}),
            }))}
          />
          <GenUXButton
            fill="outline"
            size="sm"
            text={t(more ? 'Hide follow-up' : 'Show follow-up')}
            onClick={() => setMore(!more)}
          />
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'stream',
      title: 'Stream a reply',
      description: 'Pause, resume or finish the recorded reply.',
      code: `import { useEffect, useState } from 'react';
import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import GenUXBubble, { type GenUXBubbleProps } from '../src/react/GenUXBubble';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-conversation.css';
function RecordedReply(props: Pick<GenUXBubbleProps, 'shape' | 'variant' | 'placement'>) {
  const { t } = useI18n();
  const parts = [
    t('Your parcel is ready.'),
    t('Visit the Moda branch.'),
    t('Show code GX-284 at counter 2'),
    t('before 18:00.'),
  ];
  const [count, setCount] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = parts.length;
  const complete = count === total;
  const playing = count > 0 && !complete && !paused;
  useEffect(() => {
    if (!playing) return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => {
      if (query.matches) setCount(total);
    };
    finish();
    query.addEventListener('change', finish);
    const timer = setInterval(() => setCount((n) => Math.min(total, n + 1)), 850);
    return () => {
      clearInterval(timer);
      query.removeEventListener('change', finish);
    };
  }, [playing, total]);
  function toggle() {
    if (!count || complete) {
      setPaused(false);
      setCount(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? total : 1);
    } else setPaused((value) => !value);
  }
  return (
    <>
      <small>{t('Recorded example. No live service is connected.')}</small>
      {count > 0 && (
        <GenUXBubble
          speaker="assistant"
          {...props}
          streaming={!complete}
          text={parts.slice(0, count).join(' ')}
        />
      )}
      <div className="genux-conversation-actions">
        <GenUXButton
          size="sm"
          fill="outline"
          onClick={toggle}
          text={t(
            !count
              ? 'Start reply'
              : complete
                ? 'Replay reply'
                : paused
                  ? 'Resume reply'
                  : 'Pause reply',
          )}
        />
        {count > 0 && !complete && (
          <GenUXButton
            size="sm"
            fill="outline"
            text={t('Show full reply')}
            onClick={() => setCount(total)}
          />
        )}
      </div>
      <span role="status">
        {complete
          ? t('Reply complete')
          : paused
            ? t('Reply paused')
            : playing
              ? t('Reply in progress')
              : t('Ready to play')}
      </span>
    </>
  );
}
export default function Example({
  variant = 'outlined',
  shape = 'default',
  placement = 'start',
}: {
  variant?: 'outlined' | 'filled' | 'borderless' | 'shadow';
  shape?: 'default' | 'round' | 'corner';
  placement?: 'start' | 'end';
} = {}) {
  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <RecordedReply placement={placement} variant={variant} shape={shape} />
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'review',
      title: 'Reply with supporting records',
      description: 'Open the records and the pickup check independently.',
      code: `import { XProvider } from '../src/react/conversation-x.js';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXBubble from '../src/react/GenUXBubble';
import { useI18n } from '../src/react/useI18n';
import GenUXSources from '../src/react/GenUXSources';
import GenUXThoughtChain from '../src/react/GenUXThoughtChain';
import '../src/styles/genux-conversation.css';

export default function Example({
  variant = 'outlined',
  shape = 'default',
  placement = 'start',
}: {
  variant?: 'outlined' | 'filled' | 'borderless' | 'shadow';
  shape?: 'default' | 'round' | 'corner';
  placement?: 'start' | 'end';
} = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <XProvider>
        <div className="genux-conversation-example">
          <GenUXBubble
            speaker="assistant"
            placement={placement}
            variant={variant}
            shape={shape}
            text={t('Order GX-284 is ready for pickup at the Moda branch.')}
            footer={
              <>
                <GenUXSources
                  label={t('Order records')}
                  items={[
                    {
                      key: 'order',
                      title: t('Order summary'),
                      description: t('GX-284 · Ready for pickup'),
                    },
                    {
                      key: 'branch',
                      title: t('Branch register'),
                      description: t('Moda · Open until 18:00'),
                    },
                  ]}
                />
                <GenUXThoughtChain
                  label={t('Order checks')}
                  items={[
                    {
                      key: 'match',
                      title: t('Match order number'),
                      status: 'success',
                      detail: t('Order GX-284 found.'),
                    },
                    {
                      key: 'pickup',
                      title: t('Check pickup point'),
                      status: 'success',
                      detail: t('Moda branch · Counter 2'),
                    },
                  ]}
                />
              </>
            }
          />
        </div>
      </XProvider>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'placement',
      type: "'start' | 'end'",
      defaultValue: 'By speaker',
      description: 'Override the alignment without changing who sent the message.',
    },
    {
      property: 'variant',
      type: "'filled' | 'outlined' | 'shadow' | 'borderless'",
      defaultValue: 'By speaker',
      description: 'Choose the message surface.',
    },
    {
      property: 'shape',
      type: "'default' | 'round' | 'corner'",
      defaultValue: 'default',
      description: 'Choose a rounded or directional message shape.',
    },
    {
      property: 'avatar',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Optional speaker picture or initials beside a message.',
    },

    {
      property: 'speaker',
      type: "'user' | 'assistant'",
      defaultValue: 'Required',
      description: 'Sets the speaker label and message alignment.',
    },
    {
      property: 'name',
      type: 'string',
      defaultValue: 'Localized speaker',
      description: 'Optional visible name for the speaker.',
    },
    {
      property: 'text',
      type: 'string',
      defaultValue: 'Required',
      description:
        'Plain text, including line breaks. The host supplies the partial or final text.',
    },
    {
      property: 'streaming',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Mark a message as incomplete until the final update.',
    },
    {
      property: 'footer',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Add sources or actions below a message.',
    },
    {
      property: 'List.items / List.label',
      type: 'readonly GenUXMessage[] / string',
      defaultValue: 'Required',
      description: 'Give each message a stable key and name the conversation.',
    },
    {
      property: 'List.autoScroll',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Follow new messages when enabled.',
    },
    {
      property: 'List.emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Message for an empty conversation.',
    },
  ],
  accessibility: [
    'Speaker names stay visible. Reduced motion shows the entire recorded reply at once.',
  ],
  notes: [
    'Import this component from genux/genux with the optional Ant Design X packages. Wrap the conversation once with XProvider inside GenUXProvider.',
    'The sample uses local text and never sends a request to a model.',
  ],
};
