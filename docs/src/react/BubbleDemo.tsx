import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useEffect, useState } from 'react';
import { XProvider } from './conversation-x.js';
import GenUXProvider from './GenUXProvider';
import GenUXButton from './GenUXButton';
import GenUXBubble, { type GenUXBubbleProps } from './GenUXBubble';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';
import GenUXSources from './GenUXSources';
import GenUXThoughtChain from './GenUXThoughtChain';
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
    const timer = setInterval(() => setCount(n => Math.min(total, n + 1)), 850);
    return () => {
      clearInterval(timer);
      query.removeEventListener('change', finish);
    };
  }, [playing, total]);
  function toggle() {
    if (!count || complete) {
      setPaused(false);
      setCount(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? total : 1);
    } else setPaused(value => !value);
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
export default function BubbleDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [variant, setVariant] = useState<'outlined' | 'filled' | 'borderless' | 'shadow'>(
    'outlined',
  );
  const [shape, setShape] = useState<'default' | 'round' | 'corner'>('default');
  const [placement, setPlacement] = useState<'start' | 'end'>('start');
  const [avatars, setAvatars] = useState<'off' | 'on'>('off');
  const [more, setMore] = useState(false);
  const messages = [
    { key: 'ask', speaker: 'user', text: t('Can I pick up order GX-284 today?') },
    {
      key: 'reply',
      speaker: 'assistant',
      text: t('Yes. Your parcel is at the Moda branch until 18:00.'),
    },
    { key: 'code', speaker: 'user', text: t('What should I bring?') },
    { key: 'answer', speaker: 'assistant', text: t('Show the pickup code in your order details.') },
  ] as const;
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <XProvider>
        <ExampleSettings title="Bubble">
          <ExampleChoice
            label="Assistant bubble"
            value={variant}
            onChange={setVariant}
            options={[
              ['outlined', 'Outlined'],
              ['filled', 'Filled'],
              ['borderless', 'Borderless'],
              ['shadow', 'Shadow'],
            ]}
          />
          <ExampleChoice
            label="Message shape"
            value={shape}
            onChange={setShape}
            options={[
              ['default', 'Default'],
              ['round', 'Rounded'],
              ['corner', 'Corner'],
            ]}
          />
          <ExampleChoice
            label="Assistant alignment"
            value={placement}
            onChange={setPlacement}
            options={[
              ['start', 'Start'],
              ['end', 'End'],
            ]}
          />
          <ExampleChoice
            label="Speaker initials"
            value={avatars}
            onChange={setAvatars}
            options={[
              ['off', 'Hidden'],
              ['on', 'Visible'],
            ]}
          />
        </ExampleSettings>
        <ExamplePreview id="bubble-conversation" title={t('Order conversation')}>
          <div className="genux-conversation-example">
            <GenUXBubble.List
              label={t('Order conversation')}
              items={(more ? messages : messages.slice(0, 2)).map(message => ({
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
        </ExamplePreview>
        <ExamplePreview id="bubble-stream" title={t('Stream a reply')}>
          <div className="genux-conversation-example">
            <RecordedReply placement={placement} variant={variant} shape={shape} />
          </div>
        </ExamplePreview>
        <ExamplePreview id="bubble-review" title={t('Reply with supporting records')}>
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
        </ExamplePreview>
      </XProvider>
    </GenUXProvider>
  );
}
