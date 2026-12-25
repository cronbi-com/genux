import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { Select, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXAvatar from './GenUXAvatar';
import GenUXBadge from './GenUXBadge';
import GenUXButton from './GenUXButton';
import GenUXFlex, { type GenUXGapName } from './GenUXFlex';
import GenUXIcon from './GenUXIcon';
import GenUXIconButton from './GenUXIconButton';
import Input from './GenUXInput';
import GenUXProvider from './GenUXProvider';
import { TweakerSettings } from './GenUXTweaker';
import { useI18n } from './useI18n';

type Justify = 'fill' | 'start' | 'center' | 'end' | 'space-between';
type Align = 'stretch' | 'start' | 'center' | 'end';

const gapNames: readonly GenUXGapName[] = ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'section'];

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
    <section id={id} className="genux-flex-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function FlexExamples() {
  const { t } = useI18n();
  const id = useId();
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [justify, setJustify] = useState<Justify>('fill');
  const [align, setAlign] = useState<Align>('stretch');
  const [gap, setGap] = useState<GenUXGapName>('md');
  const [wrap, setWrap] = useState(true);
  const [pinned, setPinned] = useState<readonly string[]>(['deniz']);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState('');

  const stages = [
    {
      key: 'research',
      icon: 'search',
      title: t('Research'),
      text: t('Four interviews are planned.'),
    },
    {
      key: 'design',
      icon: 'file-text',
      title: t('Design'),
      text: t('Two layouts are ready for review. The team picks one on Thursday.'),
    },
    {
      key: 'release',
      icon: 'calendar-blank',
      title: t('Release'),
      text: t('Planned for 12 May.'),
    },
  ];
  const people = [
    { key: 'deniz', name: 'Deniz Kaya', role: t('Product designer') },
    { key: 'mert', name: 'Mert Aydın', role: t('Frontend developer') },
    { key: 'elif', name: 'Elif Demir', role: t('Content editor, Turkish and English') },
  ];
  const projects = [
    {
      key: 'portal',
      title: t('Customer portal'),
      text: t('Sign-in, orders and invoices.'),
      status: t('In progress'),
      tone: 'info' as const,
    },
    {
      key: 'catalog',
      title: t('Product catalog'),
      text: t('Search, filters and product pages.'),
      status: t('In review'),
      tone: 'warning' as const,
    },
    {
      key: 'handbook',
      title: t('Team handbook'),
      text: t('How we write, name and publish.'),
      status: t('Ready'),
      tone: 'success' as const,
    },
    {
      key: 'reports',
      title: t('Monthly reports'),
      text: t('One page for each team.'),
      status: t('Draft'),
      tone: 'neutral' as const,
    },
  ];

  function saveNote(event: FormEvent<HTMLElement>) {
    event.preventDefault();
    setSaved(note.trim());
  }

  return (
    <div className="genux-flex-demo" data-demo="flex">
      <TweakerSettings title="Flex">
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
        <label className="playground-control" htmlFor={`${id}-gap`}>
          {t('Gap')}
          <Select
            id={`${id}-gap`}
            value={gap}
            onChange={setGap}
            options={gapNames.map(value => ({ value, label: value }))}
          />
        </label>
        <label className="playground-control" htmlFor={`${id}-justify`}>
          {t('Along the line')}
          <Select
            id={`${id}-justify`}
            value={justify}
            onChange={setJustify}
            options={[
              { value: 'fill', label: t('Fill the line') },
              { value: 'start', label: t('Start') },
              { value: 'center', label: t('Center') },
              { value: 'end', label: t('End') },
              { value: 'space-between', label: t('Space between') },
            ]}
          />
        </label>
        <label className="playground-control" htmlFor={`${id}-align`}>
          {t('Across the line')}
          <Select
            id={`${id}-align`}
            value={align}
            onChange={setAlign}
            options={[
              { value: 'stretch', label: t('Same height') },
              { value: 'start', label: t('Start') },
              { value: 'center', label: t('Center') },
              { value: 'end', label: t('End') },
            ]}
          />
        </label>
        <label className="control-row">
          <Switch checked={wrap} onChange={setWrap} aria-label={t('Continue on a new line')} />
          {t('Continue on a new line')}
        </label>
      </TweakerSettings>
      <nav className="genux-flex-demo-navigation" aria-label={t('Flex examples')}>
        <a href="#flex-direction-section">{t('Direction and alignment')}</a>
        <a href="#flex-grow-section">{t('One part grows')}</a>
        <a href="#flex-wrap-section">{t('Wrap without breakpoints')}</a>
        <a href="#flex-form-section">{t('A form as one column')}</a>
      </nav>

      <Section
        id="flex-direction-section"
        eyebrow={t('01 · Arrange')}
        title={t('Direction and alignment')}
        text={t(
          'Three stages in one container. Open the Tweaker to change the direction, the gap and how the parts line up.',
        )}
      >
        <ExamplePreview id="flex-direction" title={t('Direction and alignment')}>
          <GenUXFlex
            as="ul"
            className="genux-flex-demo-track"
            aria-label={t('Project stages')}
            data-orientation={orientation}
            data-fill={justify === 'fill' || undefined}
            data-align={align}
            orientation={orientation}
            gap={gap}
            justify={justify === 'fill' ? undefined : justify}
            align={align}
            wrap={wrap}
          >
            {stages.map(stage => (
              <li key={stage.key} className="genux-flex-demo-stage">
                <GenUXIcon name={stage.icon} />
                <p className="genux-flex-demo-name">{stage.title}</p>
                <p className="genux-flex-demo-muted">{stage.text}</p>
              </li>
            ))}
          </GenUXFlex>
        </ExamplePreview>
      </Section>

      <Section
        id="flex-grow-section"
        eyebrow={t('02 · Share the space')}
        title={t('One part grows')}
        text={t(
          'The name takes the free space; the picture and the actions keep their own size. The list is still a real list.',
        )}
      >
        <ExamplePreview id="flex-people" title={t('One part grows')}>
          <GenUXFlex
            as="ul"
            orientation="vertical"
            className="genux-flex-demo-list"
            aria-label={t('Project team')}
          >
            {people.map(person => {
              const isPinned = pinned.includes(person.key);
              return (
                <li key={person.key}>
                  {/* Below about 8rem for the name, the action moves to its own line. */}
                  <GenUXFlex align="center" justify="end" gap="md" rowGap="xs" wrap>
                    <GenUXAvatar name={person.name} decorative />
                    <GenUXFlex orientation="vertical" flex="1 1 8rem">
                      <span className="genux-flex-demo-name">{person.name}</span>
                      <span className="genux-flex-demo-muted">{person.role}</span>
                    </GenUXFlex>
                    <GenUXButton
                      fill={isPinned ? 'tint' : 'outline'}
                      icon={isPinned ? 'check' : 'plus'}
                      text={t('Pin')}
                      aria-pressed={isPinned}
                      aria-label={t('Pin {name}', { name: person.name })}
                      onClick={() =>
                        setPinned(keys =>
                          keys.includes(person.key)
                            ? keys.filter(key => key !== person.key)
                            : [...keys, person.key],
                        )
                      }
                    />
                  </GenUXFlex>
                </li>
              );
            })}
          </GenUXFlex>
        </ExamplePreview>
      </Section>

      <Section
        id="flex-wrap-section"
        eyebrow={t('03 · Fit what fits')}
        title={t('Wrap without breakpoints')}
        text={t(
          'Each card asks for 220 px. The container decides how many fit, so the same code works in a page, a panel or on a phone.',
        )}
      >
        <ExamplePreview id="flex-wrap-cards" title={t('Wrap without breakpoints')}>
          <GenUXFlex as="ul" wrap gap="md" aria-label={t('Projects')}>
            {projects.map(project => (
              <li key={project.key} className="genux-flex-demo-card">
                <GenUXFlex orientation="vertical" align="start" gap="xs">
                  <GenUXBadge kind="label" tone={project.tone} label={project.status} />
                  <p className="genux-flex-demo-name">{project.title}</p>
                  <p className="genux-flex-demo-muted">{project.text}</p>
                </GenUXFlex>
              </li>
            ))}
          </GenUXFlex>
        </ExamplePreview>
      </Section>

      <Section
        id="flex-form-section"
        eyebrow={t('04 · Keep the element')}
        title={t('A form as one column')}
        text={t('The container is the form itself, so Enter and the Save button work as usual.')}
      >
        <ExamplePreview id="flex-form" title={t('A form as one column')}>
          <GenUXFlex as="form" orientation="vertical" gap="md" onSubmit={saveNote}>
            <GenUXFlex orientation="vertical" gap="xs">
              <label htmlFor={`${id}-note`}>{t('Note for the team')}</label>
              <Input
                id={`${id}-note`}
                value={note}
                maxLength={80}
                placeholder={t('For example, Review moved to Friday')}
                onChange={event => setNote(event.target.value)}
              />
            </GenUXFlex>
            <GenUXFlex justify="space-between" align="center" gap="sm" wrap>
              <span className="genux-flex-demo-muted" role="status">
                {saved ? t('Kept on this page: {note}', { note: saved }) : t('Nothing saved yet.')}
              </span>
              <GenUXFlex gap="sm" align="center">
                <GenUXIconButton
                  icon="trash"
                  fill="text"
                  aria-label={t('Clear note')}
                  title={t('Clear note')}
                  onClick={() => {
                    setNote('');
                    setSaved('');
                  }}
                />
                <GenUXButton htmlType="submit" text={t('Save')} disabled={!note.trim()} />
              </GenUXFlex>
            </GenUXFlex>
          </GenUXFlex>
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function FlexDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <FlexExamples />
    </GenUXProvider>
  );
}
