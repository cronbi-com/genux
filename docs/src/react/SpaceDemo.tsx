import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { Select, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXButton from './GenUXButton';
import type { GenUXGapName } from './GenUXFlex';
import GenUXIcon from './GenUXIcon';
import GenUXIconButton from './GenUXIconButton';
import Input from './GenUXInput';
import GenUXProvider from './GenUXProvider';
import GenUXSpace, { GenUXSpaceAddon, GenUXSpaceCompact } from './GenUXSpace';
import { TweakerSettings } from './GenUXTweaker';
import { useI18n } from './useI18n';

const gapNames: readonly GenUXGapName[] = ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'section'];
const zoomSteps = [50, 75, 100, 125, 150] as const;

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
    <section id={id} className="genux-space-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function SpaceExamples() {
  const { t, locale } = useI18n();
  const id = useId();
  const [gap, setGap] = useState<GenUXGapName>('sm');
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [separator, setSeparator] = useState(false);
  const [letter, setLetter] = useState<'draft' | 'saved' | 'scheduled'>('draft');
  const [zoom, setZoom] = useState(2);
  const [contacts, setContacts] = useState(0);
  const [fileAction, setFileAction] = useState('');
  const [address, setAddress] = useState('studio');
  const [budget, setBudget] = useState('1200');
  const budgetError = !/^\d+([.,]\d{1,2})?$/.test(budget.trim());
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [invited, setInvited] = useState<readonly string[]>([]);

  const fileActions = [
    { icon: 'download', label: t('Download'), result: t('Download chosen') },
    { icon: 'folder', label: t('Move to folder'), result: t('Move chosen') },
    { icon: 'trash', label: t('Delete'), result: t('Delete chosen'), danger: true },
  ];
  const letterStates = {
    draft: t('Not saved yet.'),
    saved: t('Saved on this page.'),
    scheduled: t('Planned for Monday at 09:00.'),
  };

  // Turkish writes the sign first (%100), the same way as the status line above the buttons.
  const fullSize = new Intl.NumberFormat(locale, { style: 'percent' }).format(1);

  // A disabled button cannot keep focus, so the last step hands it to the 100% button.
  function changeZoom(next: number, button: HTMLElement) {
    setZoom(next);
    if (next === 0 || next === zoomSteps.length - 1)
      button.closest('[role="group"]')?.querySelectorAll('button')[1]?.focus();
  }

  function invite(event: FormEvent) {
    event.preventDefault();
    const value = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    setEmailError(!valid);
    if (!valid) return;
    setInvited(list => (list.includes(value) ? list : [...list, value]));
    setEmail('');
  }

  return (
    <div className="genux-space-demo" data-demo="space">
      <TweakerSettings title="Space">
        <label className="playground-control" htmlFor={`${id}-gap`}>
          {t('Gap')}
          <Select
            id={`${id}-gap`}
            value={gap}
            onChange={setGap}
            options={gapNames.map(value => ({ value, label: value }))}
          />
        </label>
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
            checked={separator}
            onChange={setSeparator}
            aria-label={t('Line between the parts')}
          />
          {t('Line between the parts')}
        </label>
      </TweakerSettings>
      <nav className="genux-space-demo-navigation" aria-label={t('Space examples')}>
        <a href="#space-actions-section">{t('A set of actions')}</a>
        <a href="#space-facts-section">{t('Facts with a separator')}</a>
        <a href="#space-joined-section">{t('Joined actions')}</a>
        <a href="#space-field-section">{t('Joined fields')}</a>
      </nav>

      <Section
        id="space-actions-section"
        eyebrow={t('01 · Even gaps')}
        title={t('A set of actions')}
        text={t(
          'Every part keeps its own size and the gap stays the same, also when the set continues on a new line.',
        )}
      >
        <ExamplePreview id="space-actions" title={t('A set of actions')}>
          <div className="genux-space-demo-panel">
            <div>
              <h4>{t('Spring letter')}</h4>
              <p className="genux-space-demo-muted" role="status">
                {letterStates[letter]}
              </p>
            </div>
            <GenUXSpace gap={gap} orientation={orientation} separator={separator}>
              <GenUXButton text={t('Save')} onClick={() => setLetter('saved')} />
              <GenUXButton
                text={t('Plan for Monday')}
                icon="calendar-blank"
                fill="outline"
                onClick={() => setLetter('scheduled')}
              />
              <GenUXButton text={t('Start again')} fill="text" onClick={() => setLetter('draft')} />
            </GenUXSpace>
          </div>
        </ExamplePreview>
      </Section>

      <Section
        id="space-facts-section"
        eyebrow={t('02 · Mark the parts')}
        title={t('Facts with a separator')}
        text={t(
          'A line or a short sign separates the parts. It is only drawn, so a screen reader hears the facts alone.',
        )}
      >
        <ExamplePreview id="space-facts" title={t('Facts with a separator')}>
          <div className="genux-space-demo-panel">
            <h4>{t('Invoice 2048')}</h4>
            <GenUXSpace gap="md" rowGap="xs" separator>
              <span>Birch Studio</span>
              <GenUXSpace gap="xs">
                <GenUXIcon name="calendar-blank" />
                <span>{t('Due 14 June')}</span>
              </GenUXSpace>
              <span>
                {new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(1240)}
              </span>
            </GenUXSpace>
            <GenUXSpace gap="xs" separator="·" className="genux-space-demo-muted">
              <span>{t('4 pages')}</span>
              <span>{t('PDF')}</span>
              <span>{t('Sent by Elif Demir')}</span>
            </GenUXSpace>
          </div>
        </ExamplePreview>
      </Section>

      <Section
        id="space-joined-section"
        eyebrow={t('03 · Read as one')}
        title={t('Joined actions')}
        text={t(
          'Compact removes the gap and the inner corners. The group has one name and every button keeps its own.',
        )}
      >
        <ExamplePreview id="space-joined-actions" title={t('Joined actions')}>
          <GenUXSpace gap="xl" align="start">
            <div className="genux-space-demo-group">
              <p role="status">{t('Zoom {value}%', { value: zoomSteps[zoom]! })}</p>
              <GenUXSpaceCompact label={t('Zoom')}>
                <GenUXIconButton
                  icon="minus"
                  fill="outline"
                  aria-label={t('Zoom out')}
                  title={t('Zoom out')}
                  disabled={zoom === 0}
                  onClick={event => changeZoom(zoom - 1, event.currentTarget)}
                />
                <GenUXButton fill="outline" text={fullSize} onClick={() => setZoom(2)} />
                <GenUXIconButton
                  icon="plus"
                  fill="outline"
                  aria-label={t('Zoom in')}
                  title={t('Zoom in')}
                  disabled={zoom === zoomSteps.length - 1}
                  onClick={event => changeZoom(zoom + 1, event.currentTarget)}
                />
              </GenUXSpaceCompact>
            </div>
            <div className="genux-space-demo-group">
              <p role="status">{t('Saved contacts: {count}', { count: contacts })}</p>
              <GenUXSpaceCompact label={t('Save options')}>
                <GenUXButton text={t('Save')} onClick={() => setContacts(count => count + 1)} />
                <GenUXIconButton
                  icon="plus"
                  aria-label={t('Save and add another')}
                  title={t('Save and add another')}
                  onClick={() => setContacts(count => count + 1)}
                />
              </GenUXSpaceCompact>
            </div>
            <div className="genux-space-demo-group">
              <p role="status">{fileAction || t('No file action yet')}</p>
              <GenUXSpaceCompact label={t('File')} orientation="vertical">
                {fileActions.map(action => (
                  <GenUXButton
                    key={action.icon}
                    text={action.label}
                    icon={action.icon}
                    fill="outline"
                    palette={action.danger ? 'coral' : undefined}
                    onClick={() => setFileAction(action.result)}
                  />
                ))}
              </GenUXSpaceCompact>
            </div>
          </GenUXSpace>
        </ExamplePreview>
      </Section>

      <Section
        id="space-field-section"
        eyebrow={t('04 · One field, one line')}
        title={t('Joined fields')}
        text={t(
          'A button or a fixed text sits at the edge of the field at the same height. Focus still marks only the field you type in.',
        )}
      >
        <ExamplePreview id="space-joined-fields" title={t('Joined fields')}>
          <div className="genux-space-demo-fields">
            <form className="genux-space-demo-field" noValidate onSubmit={invite}>
              <label htmlFor={`${id}-email`}>{t('Invite a teammate')}</label>
              <GenUXSpaceCompact label={t('Invite a teammate')} block>
                <Input
                  id={`${id}-email`}
                  type="email"
                  autoComplete="off"
                  value={email}
                  placeholder={t('name@example.com')}
                  status={emailError ? 'error' : undefined}
                  aria-invalid={emailError || undefined}
                  aria-describedby={`${id}-email-help`}
                  onChange={event => {
                    setEmail(event.target.value);
                    setEmailError(false);
                  }}
                />
                <GenUXButton htmlType="submit" text={t('Invite')} />
              </GenUXSpaceCompact>
              <p
                id={`${id}-email-help`}
                className={emailError ? 'genux-space-demo-error' : 'genux-space-demo-muted'}
                role="status"
              >
                {emailError
                  ? t('Write the address with an @ sign and a domain.')
                  : invited.length
                    ? t('On the list: {names}', { names: invited.join(', ') })
                    : t('Nobody is invited yet. No mail is sent from this page.')}
              </p>
            </form>
            <div className="genux-space-demo-field">
              <label htmlFor={`${id}-address`}>{t('Site address')}</label>
              <GenUXSpaceCompact label={t('Site address')} block>
                <Input
                  id={`${id}-address`}
                  value={address}
                  maxLength={24}
                  aria-describedby={`${id}-domain`}
                  onChange={event => setAddress(event.target.value)}
                />
                <GenUXSpaceAddon id={`${id}-domain`}>.example.com</GenUXSpaceAddon>
              </GenUXSpaceCompact>
            </div>
            <div className="genux-space-demo-field">
              <label htmlFor={`${id}-budget`}>{t('Monthly budget')}</label>
              <GenUXSpaceCompact label={t('Monthly budget')} block>
                <GenUXSpaceAddon id={`${id}-currency`} status={budgetError ? 'error' : undefined}>
                  EUR
                </GenUXSpaceAddon>
                <Input
                  id={`${id}-budget`}
                  inputMode="decimal"
                  value={budget}
                  status={budgetError ? 'error' : undefined}
                  aria-invalid={budgetError || undefined}
                  aria-describedby={`${id}-currency ${id}-budget-help`}
                  onChange={event => setBudget(event.target.value)}
                />
              </GenUXSpaceCompact>
              <p
                id={`${id}-budget-help`}
                className={budgetError ? 'genux-space-demo-error' : 'genux-space-demo-muted'}
                role="status"
              >
                {budgetError ? t('Use digits only, for example 1200.') : t('Digits only.')}
              </p>
            </div>
          </div>
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function SpaceDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <SpaceExamples />
    </GenUXProvider>
  );
}
