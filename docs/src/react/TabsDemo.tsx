import { useId, useState, type ReactNode } from 'react';
import { Select, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXBadge from './GenUXBadge';
import GenUXIcon from './GenUXIcon';
import GenUXIconButton from './GenUXIconButton';
import Input from './GenUXInput';
import GenUXProvider from './GenUXProvider';
import Segmented from './GenUXSegmented';
import GenUXTabs, { type GenUXTabItem, type GenUXTabsPlacement } from './GenUXTabs';
import { TweakerSettings } from './GenUXTweaker';
import { useI18n } from './useI18n';

type OpenRecord = Readonly<{ key: string; number?: number; name?: string; amount: number }>;
type Summary = 'daily' | 'weekly' | 'off';

const firstRecords: readonly OpenRecord[] = [
  { key: 'aster', name: 'Aster Workshop', amount: 1240 },
  { key: 'birch', name: 'Birch Studio', amount: 860 },
  { key: 'cedar', name: 'Cedar Office', amount: 2315 },
];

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
    <section id={id} className="genux-tabs-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function TabsExamples() {
  const { t, locale } = useI18n();
  const id = useId();
  const [variant, setVariant] = useState<'line' | 'card'>('line');
  const [placement, setPlacement] = useState<GenUXTabsPlacement>('top');
  const [icons, setIcons] = useState(true);
  const [recordTab, setRecordTab] = useState('overview');
  const [notes, setNotes] = useState('');
  const [scans, setScans] = useState(0);
  const [records, setRecords] = useState(firstRecords);
  const [openRecord, setOpenRecord] = useState('aster');
  const [created, setCreated] = useState(0);
  const [message, setMessage] = useState('');
  const [displayName, setDisplayName] = useState('Deniz Kaya');
  const [summary, setSummary] = useState<Summary>('weekly');

  const recordName = (record: OpenRecord) =>
    record.name ?? t('New record {number}', { number: record.number ?? 1 });
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' });
  // With the year the twelve names are wider than the largest example frame in every language.
  const months = Array.from({ length: 12 }, (_, month) =>
    new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
      new Date(2026, month, 1),
    ),
  );

  const projectItems: GenUXTabItem[] = [
    {
      key: 'overview',
      label: t('Overview'),
      icon: icons ? 'squares-four' : undefined,
      children: (
        <div className="genux-tabs-demo-panel">
          <dl className="genux-tabs-demo-facts">
            <div>
              <dt>{t('Project')}</dt>
              <dd>{t('Harbor office refit')}</dd>
            </div>
            <div>
              <dt>{t('Lead')}</dt>
              <dd>Deniz Kaya</dd>
            </div>
            <div>
              <dt>{t('Status')}</dt>
              <dd>
                <GenUXBadge variant="soft" tone="success" label={t('On track')} />
              </dd>
            </div>
          </dl>
        </div>
      ),
    },
    {
      key: 'notes',
      label: t('Notes'),
      icon: icons ? 'list' : undefined,
      children: (
        <div className="genux-tabs-demo-panel genux-tabs-demo-field">
          <label htmlFor={`${id}-notes`}>{t('Meeting notes')}</label>
          <Input.TextArea
            id={`${id}-notes`}
            value={notes}
            rows={3}
            aria-describedby={`${id}-notes-help`}
            onChange={event => setNotes(event.target.value)}
          />
          <p id={`${id}-notes-help`} className="genux-tabs-demo-note">
            {t('Open another tab and come back: your draft is still here.')}
          </p>
        </div>
      ),
    },
    {
      key: 'files',
      label: t('Files'),
      icon: icons ? 'folder' : undefined,
      children: (
        <ul className="genux-tabs-demo-files" aria-label={t('Files')}>
          {[
            t('Floor plan.pdf'),
            t('Quote.xlsx'),
            ...Array.from({ length: scans }, (_, index) =>
              t('Scan {number}.pdf', { number: index + 1 }),
            ),
          ].map(file => (
            <li key={file}>
              <GenUXIcon name="file-text" />
              {file}
            </li>
          ))}
        </ul>
      ),
    },
    {
      key: 'billing',
      label: t('Billing'),
      icon: icons ? 'lock-simple' : undefined,
      disabled: true,
    },
  ];

  const recordItems: GenUXTabItem[] = records.map((record, index) => {
    const name = recordName(record);
    const item = {
      key: record.key,
      label: name,
      children: (
        <div className="genux-tabs-demo-panel">
          <dl className="genux-tabs-demo-facts">
            <div>
              <dt>{t('Customer')}</dt>
              <dd>{name}</dd>
            </div>
            <div>
              <dt>{t('Open amount')}</dt>
              <dd>{money.format(record.amount)}</dd>
            </div>
          </dl>
        </div>
      ),
    };
    return index === 0
      ? item
      : { ...item, closable: true, closeLabel: t('Close {name}', { name }) };
  });

  function addRecord() {
    const number = created + 1;
    const record = { key: `new-${number}`, number, amount: 0 };
    setCreated(number);
    setRecords(current => [...current, record]);
    setOpenRecord(record.key);
    setMessage(t('{name} opened.', { name: recordName(record) }));
  }

  function closeRecord(key: string) {
    const index = records.findIndex(record => record.key === key);
    const closed = records[index];
    if (!closed) return;
    const rest = records.filter(record => record.key !== key);
    setRecords(rest);
    // The caller owns the selection: the neighbour takes over when the open tab closes.
    if (key === openRecord) setOpenRecord(rest[Math.min(index, rest.length - 1)]?.key ?? '');
    setMessage(t('{name} closed.', { name: recordName(closed) }));
  }

  return (
    <div className="genux-tabs-demo" data-demo="tabs">
      <TweakerSettings title="Tabs">
        <label className="playground-control" htmlFor={`${id}-variant`}>
          {t('Tab style')}
          <Select
            id={`${id}-variant`}
            data-tabs-variant
            value={variant}
            onChange={setVariant}
            options={[
              { value: 'line', label: t('Underline') },
              { value: 'card', label: t('Card') },
            ]}
          />
        </label>
        <label className="playground-control" htmlFor={`${id}-placement`}>
          {t('Tab list position')}
          <Select
            id={`${id}-placement`}
            data-tabs-placement
            value={placement}
            onChange={setPlacement}
            options={[
              { value: 'top', label: t('Above the panel') },
              { value: 'bottom', label: t('Below the panel') },
              { value: 'start', label: t('At the start side') },
              { value: 'end', label: t('At the end side') },
            ]}
          />
        </label>
        <label className="control-row">
          <Switch
            data-tabs-icons
            checked={icons}
            onChange={setIcons}
            aria-label={t('Show icons')}
          />
          {t('Show icons')}
        </label>
      </TweakerSettings>
      <nav className="genux-tabs-demo-links" aria-label={t('Tabs examples')}>
        <a href="#tabs-record">{t('One record, several views')}</a>
        <a href="#tabs-open">{t('Open and close')}</a>
        <a href="#tabs-many">{t('More tabs than room')}</a>
        <a href="#tabs-settings">{t('Tabs at the side')}</a>
      </nav>
      <Section
        id="tabs-record"
        eyebrow={t('01 · Stay on the record')}
        title={t('One record, several views')}
        text={t('Each view keeps what you typed. Billing is visible but not available yet.')}
      >
        <ExamplePreview id="tabs-project-record" title={t('One record, several views')}>
          <div className="genux-tabs-demo-panel">
            <GenUXTabs
              label={t('Project views')}
              variant={variant}
              placement={placement}
              activeKey={recordTab}
              onChange={setRecordTab}
              items={projectItems}
              extra={{
                end: (
                  <GenUXIconButton
                    icon="plus"
                    fill="tint"
                    aria-label={t('Add a scan')}
                    onClick={() => {
                      setScans(count => count + 1);
                      setRecordTab('files');
                    }}
                  />
                ),
              }}
            />
            <p className="genux-tabs-demo-note" role="status">
              {scans ? t('{name} added.', { name: t('Scan {number}.pdf', { number: scans }) }) : ''}
            </p>
          </div>
        </ExamplePreview>
      </Section>
      <Section
        id="tabs-open"
        eyebrow={t('02 · Work on a few at once')}
        title={t('Open and close')}
        text={t('Add a record or close one by name. The first tab stays open.')}
      >
        <ExamplePreview id="tabs-open-records" title={t('Open and close')}>
          <div className="genux-tabs-demo-panel" data-tabs-open-records>
            <GenUXTabs
              label={t('Open records')}
              variant="editable-card"
              activeKey={openRecord}
              onChange={setOpenRecord}
              items={recordItems}
              onAdd={addRecord}
              addLabel={t('New record')}
              onRemove={closeRecord}
            />
            <p className="genux-tabs-demo-note" role="status">
              {message}
            </p>
          </div>
        </ExamplePreview>
      </Section>
      <Section
        id="tabs-many"
        eyebrow={t('03 · Keep every tab in reach')}
        title={t('More tabs than room')}
        text={t(
          'Tabs that do not fit move into the More list. On touch screens you swipe the row.',
        )}
      >
        <ExamplePreview id="tabs-year-plan" title={t('More tabs than room')}>
          <GenUXTabs
            label={t('Year plan')}
            variant="card"
            defaultActiveKey="0"
            items={months.map((month, index) => ({
              key: String(index),
              label: month,
              children: (
                <div className="genux-tabs-demo-panel">
                  <h4>{month}</h4>
                  <p className="genux-tabs-demo-note">{t('Nothing is planned here yet.')}</p>
                </div>
              ),
            }))}
          />
        </ExamplePreview>
      </Section>
      <Section
        id="tabs-settings"
        eyebrow={t('04 · Room for longer names')}
        title={t('Tabs at the side')}
        text={t('A side list suits settings with longer names. Up and Down move between them.')}
      >
        <ExamplePreview id="tabs-account-settings" title={t('Tabs at the side')}>
          <GenUXTabs
            label={t('Account settings')}
            placement="start"
            defaultActiveKey="profile"
            items={[
              {
                key: 'profile',
                label: t('Profile and display name'),
                icon: 'user',
                children: (
                  <div className="genux-tabs-demo-panel genux-tabs-demo-field">
                    <label htmlFor={`${id}-name`}>{t('Display name')}</label>
                    <Input
                      id={`${id}-name`}
                      value={displayName}
                      onChange={event => setDisplayName(event.target.value)}
                    />
                  </div>
                ),
              },
              {
                key: 'messages',
                label: t('Email summary schedule'),
                icon: 'bell',
                children: (
                  <div className="genux-tabs-demo-panel genux-tabs-demo-field">
                    <span id={`${id}-summary`}>{t('Send a summary')}</span>
                    <Segmented<Summary>
                      aria-labelledby={`${id}-summary`}
                      value={summary}
                      onChange={setSummary}
                      options={[
                        { value: 'daily', label: t('Daily') },
                        { value: 'weekly', label: t('Weekly') },
                        { value: 'off', label: t('Never') },
                      ]}
                    />
                  </div>
                ),
              },
              {
                key: 'team',
                label: t('People with access'),
                icon: 'users',
                children: (
                  <p className="genux-tabs-demo-note">{t('You are the only person here.')}</p>
                ),
              },
            ]}
          />
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function TabsDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <TabsExamples />
    </GenUXProvider>
  );
}
