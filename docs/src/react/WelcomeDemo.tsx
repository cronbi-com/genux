import { useId, useState, type ReactNode } from 'react';
import { Select, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXButton from './GenUXButton';
import Input from './GenUXInput';
import GenUXPrompts from './GenUXPrompts';
import GenUXProvider from './GenUXProvider';
import { TweakerSettings } from './GenUXTweaker';
import GenUXWelcome from './GenUXWelcome';
import GenUXXProvider from './GenUXXProvider';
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
    <section id={id} className="genux-welcome-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function WelcomeExamples() {
  const { t } = useI18n();
  const id = useId();
  const [variant, setVariant] = useState<'filled' | 'borderless'>('filled');
  const [icon, setIcon] = useState(true);
  const [help, setHelp] = useState(false);
  const [question, setQuestion] = useState('');

  return (
    <GenUXXProvider>
      <div className="genux-welcome-demo" data-demo="welcome">
        <TweakerSettings title="Welcome">
          <label className="playground-control" htmlFor={`${id}-variant`}>
            {t('Surface')}
            <Select
              id={`${id}-variant`}
              value={variant}
              onChange={setVariant}
              options={[
                { value: 'filled', label: t('Quiet surface') },
                { value: 'borderless', label: t('No surface') },
              ]}
            />
          </label>
          <label className="control-row">
            <Switch checked={icon} onChange={setIcon} aria-label={t('Icon beside the title')} />
            {t('Icon beside the title')}
          </label>
        </TweakerSettings>
        <nav className="genux-welcome-demo-navigation" aria-label={t('Welcome examples')}>
          <a href="#welcome-greeting-section">{t('A greeting with one action')}</a>
          <a href="#welcome-start-section">{t('An empty conversation')}</a>
        </nav>

        <Section
          id="welcome-greeting-section"
          eyebrow={t('01 · Say what this is for')}
          title={t('A greeting with one action')}
          text={t(
            'The title greets, the line below says what a person can ask here. One action may stand at the end.',
          )}
        >
          <ExamplePreview id="welcome-greeting" title={t('A greeting with one action')}>
            <div className="genux-welcome-demo-stage">
              <GenUXWelcome
                variant={variant}
                icon={icon ? 'chat-circle' : undefined}
                title={t('Good morning, Elif')}
                description={t('Ask about orders, stock or the plan for this week.')}
                extra={
                  <GenUXButton
                    fill="outline"
                    text={t('What can I ask?')}
                    aria-expanded={help}
                    aria-controls={help ? `${id}-help` : undefined}
                    onClick={() => setHelp(value => !value)}
                  />
                }
              />
              {help && (
                <p id={`${id}-help`}>
                  {t(
                    'Write a question in your own words, for example: Which orders are late today?',
                  )}
                </p>
              )}
            </div>
          </ExamplePreview>
        </Section>

        <Section
          id="welcome-start-section"
          eyebrow={t('02 · Offer a first step')}
          title={t('An empty conversation')}
          text={t(
            'Welcome, ready questions and the message field together fill the empty page. A question goes into the field, so it can still be changed.',
          )}
        >
          <ExamplePreview id="welcome-start" title={t('An empty conversation')}>
            <div className="genux-welcome-demo-stage">
              <GenUXWelcome
                variant="borderless"
                icon="sparkle"
                title={t('How can I help?')}
                description={t('Choose a question or write your own.')}
              />
              <GenUXPrompts
                label={t('Ready questions')}
                onSelect={prompt => setQuestion(prompt.label)}
                items={[
                  { key: 'late', label: t('Which orders are late today?') },
                  { key: 'stock', label: t('What is running out of stock?') },
                  { key: 'week', label: t('Summarise this week') },
                ]}
              />
              <label htmlFor={`${id}-question`}>{t('Your question')}</label>
              <Input
                id={`${id}-question`}
                value={question}
                aria-describedby={`${id}-note`}
                onChange={event => setQuestion(event.target.value)}
              />
              <p id={`${id}-note`} className="genux-welcome-demo-muted">
                {t('This example stays on the page. Nothing is sent.')}
              </p>
            </div>
          </ExamplePreview>
        </Section>
      </div>
    </GenUXXProvider>
  );
}

export default function WelcomeDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <WelcomeExamples />
    </GenUXProvider>
  );
}
