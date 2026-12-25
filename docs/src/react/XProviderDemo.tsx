import { useState, type ReactNode } from 'react';
import { Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXButton from './GenUXButton';
import GenUXPrompts from './GenUXPrompts';
import GenUXProvider from './GenUXProvider';
import GenUXSpace from './GenUXSpace';
import GenUXThink from './GenUXThink';
import { TweakerSettings } from './GenUXTweaker';
import GenUXWelcome from './GenUXWelcome';
import GenUXXProvider, { useGenUXXText } from './GenUXXProvider';
import { useI18n } from './useI18n';

function Section({
  id,
  eyebrow,
  title,
  text,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="genux-x-provider-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

/** GenUX buttons that take their names from the nearest GenUXXProvider. */
function SharedWords() {
  const { t } = useI18n();
  const conversations = useGenUXXText('Conversations');
  const actions = useGenUXXText('Actions');
  const bubble = useGenUXXText('Bubble');
  // The state keeps the name of the word, so the last line follows a language change.
  const words = {
    create: conversations.create,
    like: actions.feedbackLike,
    dislike: actions.feedbackDislike,
    ok: bubble.editableOk,
    cancel: bubble.editableCancel,
  };
  const [pressed, setPressed] = useState<keyof typeof words>();
  const button = (name: keyof typeof words) => (
    <GenUXButton fill="outline" text={words[name]} onClick={() => setPressed(name)} />
  );
  return (
    <div className="genux-x-provider-demo-stage">
      <dl className="genux-x-provider-demo-words">
        <div>
          <dt>{t('Conversation list')}</dt>
          <dd>{button('create')}</dd>
        </div>
        <div>
          <dt>{t('Rate an answer')}</dt>
          <dd>
            <GenUXSpace>
              {button('like')}
              {button('dislike')}
            </GenUXSpace>
          </dd>
        </div>
        <div>
          <dt>{t('Edit a message')}</dt>
          <dd>
            <GenUXSpace>
              {button('ok')}
              {button('cancel')}
            </GenUXSpace>
          </dd>
        </div>
      </dl>
      <p role="status">
        {pressed ? t('Pressed: {name}', { name: words[pressed] }) : t('Nothing is pressed yet.')}
      </p>
    </div>
  );
}

function XProviderExamples() {
  const { t } = useI18n();
  const [ownWords, setOwnWords] = useState(true);
  const [question, setQuestion] = useState('');
  const questions = [
    { key: 'late', label: t('Which orders are late today?') },
    { key: 'week', label: t('Summarise this week') },
  ];
  const chosen = questions.find(item => item.key === question);

  return (
    <div className="genux-x-provider-demo" data-demo="x-provider">
      <TweakerSettings title="XProvider">
        <label className="control-row">
          <Switch
            checked={ownWords}
            onChange={setOwnWords}
            aria-label={t('Own word for a new conversation')}
          />
          {t('Own word for a new conversation')}
        </label>
      </TweakerSettings>
      <nav className="genux-x-provider-demo-navigation" aria-label={t('XProvider examples')}>
        <a href="#x-provider-shared-section">{t('One theme for the conversation')}</a>
        <a href="#x-provider-words-section">{t('Built-in words in the page language')}</a>
      </nav>

      <Section
        id="x-provider-shared-section"
        eyebrow={t('01 · Set it once')}
        title={t('One theme for the conversation')}
        text={t(
          'Welcome, Prompts and Think stand in one provider. Light or dark mode, size and colours come from GenUXProvider above it.',
        )}
      >
        <ExamplePreview id="x-provider-shared" title={t('One theme for the conversation')}>
          <GenUXXProvider>
            <div className="genux-x-provider-demo-stage">
              <GenUXWelcome
                icon="chat-circle"
                title={t('How can I help?')}
                description={t('Choose a question or write your own.')}
              />
              <GenUXPrompts
                label={t('Ready questions')}
                onSelect={prompt => setQuestion(prompt.key)}
                items={questions}
              />
              <GenUXThink title={t('How an answer is prepared')}>
                <p>{t('The orders are read, compared with today and sorted by customer.')}</p>
              </GenUXThink>
              <p role="status">
                {chosen
                  ? t('Chosen: {label}', { label: chosen.label })
                  : t('Nothing is chosen yet.')}
              </p>
            </div>
          </GenUXXProvider>
        </ExamplePreview>
      </Section>

      <Section
        id="x-provider-words-section"
        eyebrow={t('02 · Speak one language')}
        title={t('Built-in words in the page language')}
        text={t(
          'Ant Design X brings its own words for buttons and messages. They follow the page language, and a single word can be replaced.',
        )}
      >
        <ExamplePreview id="x-provider-words" title={t('Built-in words in the page language')}>
          <GenUXXProvider
            messages={ownWords ? { Conversations: { create: t('New question') } } : undefined}
          >
            <SharedWords />
          </GenUXXProvider>
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function XProviderDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <XProviderExamples />
    </GenUXProvider>
  );
}
