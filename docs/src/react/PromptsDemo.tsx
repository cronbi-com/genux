import { useId, useState, type ReactNode } from 'react';
import { Select, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import Input from './GenUXInput';
import GenUXPrompts, { type GenUXPrompt, type GenUXPromptGroup } from './GenUXPrompts';
import GenUXProvider from './GenUXProvider';
import { TweakerSettings } from './GenUXTweaker';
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
    <section id={id} className="genux-prompts-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function PromptsExamples() {
  const { t } = useI18n();
  const id = useId();
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [showLabel, setShowLabel] = useState(true);
  const [question, setQuestion] = useState('');
  const [task, setTask] = useState('');
  const [topic, setTopic] = useState('');
  const tasks: readonly GenUXPrompt[] = [
    {
      key: 'plan',
      icon: 'calendar-blank',
      label: t('Plan the week'),
      description: t('Deliveries and visits from Monday to Friday'),
    },
    {
      key: 'compare',
      icon: 'chart-bar',
      label: t('Compare two months'),
      description: t('Sales by product, with the largest change first'),
    },
    {
      key: 'letter',
      icon: 'file-text',
      label: t('Draft a customer letter'),
      description: t('A first text that you can edit'),
    },
    {
      key: 'payroll',
      icon: 'lock-simple',
      label: t('Check the payroll'),
      description: t('Needs the finance role'),
      disabled: true,
    },
  ];
  const topics: readonly GenUXPromptGroup[] = [
    {
      key: 'orders',
      label: t('Orders'),
      items: [
        { key: 'late', label: t('Which orders are late today?') },
        { key: 'returns', label: t('Show the open returns') },
      ],
    },
    {
      key: 'team',
      label: t('Team'),
      items: [
        { key: 'away', label: t('Who is away this week?') },
        { key: 'shift', label: t('Who works on Saturday?') },
      ],
    },
  ];
  // The state keeps the key, so the line below a set follows a language change.
  const chosen = (prompts: readonly GenUXPrompt[], key: string) => {
    const prompt = prompts.find(item => item.key === key);
    return prompt ? t('Chosen: {label}', { label: prompt.label }) : t('Nothing is chosen yet.');
  };

  return (
    <GenUXXProvider>
      <div className="genux-prompts-demo" data-demo="prompts">
        <TweakerSettings title="Prompts">
          <label className="playground-control" htmlFor={`${id}-orientation`}>
            {t('Direction')}
            <Select
              id={`${id}-orientation`}
              value={orientation}
              onChange={setOrientation}
              options={[
                { value: 'horizontal', label: t('Horizontal') },
                { value: 'vertical', label: t('Vertical') },
              ]}
            />
          </label>
          <label className="control-row">
            <Switch
              checked={showLabel}
              onChange={setShowLabel}
              aria-label={t('Visible name of the set')}
            />
            {t('Visible name of the set')}
          </label>
        </TweakerSettings>
        <nav className="genux-prompts-demo-navigation" aria-label={t('Prompts examples')}>
          <a href="#prompts-short-section">{t('Short questions')}</a>
          <a href="#prompts-described-section">{t('Questions with a description')}</a>
          <a href="#prompts-groups-section">{t('Questions in groups')}</a>
        </nav>

        <Section
          id="prompts-short-section"
          eyebrow={t('01 · Start without typing')}
          title={t('Short questions')}
          text={t(
            'Each question is a GenUX button. A press puts it into the message field, where it can still be changed.',
          )}
        >
          <ExamplePreview id="prompts-short" title={t('Short questions')}>
            <div className="genux-prompts-demo-stage">
              <GenUXPrompts
                label={t('You could ask')}
                showLabel={showLabel}
                orientation={orientation}
                onSelect={prompt => setQuestion(prompt.label)}
                items={[
                  { key: 'late', label: t('Which orders are late today?') },
                  { key: 'stock', label: t('What is running out of stock?') },
                  { key: 'returns', label: t('Show the open returns') },
                ]}
              />
              <label htmlFor={`${id}-question`}>{t('Your question')}</label>
              <Input
                id={`${id}-question`}
                value={question}
                aria-describedby={`${id}-note`}
                onChange={event => setQuestion(event.target.value)}
              />
              <p id={`${id}-note`} className="genux-prompts-demo-muted">
                {t('This example stays on the page. Nothing is sent.')}
              </p>
            </div>
          </ExamplePreview>
        </Section>

        <Section
          id="prompts-described-section"
          eyebrow={t('02 · Say what comes back')}
          title={t('Questions with a description')}
          text={t(
            'A short line tells what the answer contains. The whole area is one button, and an unavailable question stays visible.',
          )}
        >
          <ExamplePreview id="prompts-described" title={t('Questions with a description')}>
            <div className="genux-prompts-demo-stage">
              <GenUXPrompts
                label={t('Tasks for today')}
                onSelect={prompt => setTask(prompt.key)}
                items={tasks}
              />
              <p role="status">{chosen(tasks, task)}</p>
            </div>
          </ExamplePreview>
        </Section>

        <Section
          id="prompts-groups-section"
          eyebrow={t('03 · Sort by subject')}
          title={t('Questions in groups')}
          text={t(
            'A group has a visible name and its own questions. Use groups when a set grows past five or six questions.',
          )}
        >
          <ExamplePreview id="prompts-groups" title={t('Questions in groups')}>
            <div className="genux-prompts-demo-stage">
              <GenUXPrompts
                label={t('Questions by subject')}
                onSelect={prompt => setTopic(prompt.key)}
                items={topics}
              />
              <p role="status">
                {chosen(
                  topics.flatMap(group => group.items),
                  topic,
                )}
              </p>
            </div>
          </ExamplePreview>
        </Section>
      </div>
    </GenUXXProvider>
  );
}

export default function PromptsDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <PromptsExamples />
    </GenUXProvider>
  );
}
