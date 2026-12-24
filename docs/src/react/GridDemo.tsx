import { useId, useState, type ReactNode } from 'react';
import { Select } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXBadge from './GenUXBadge';
import GenUXFlex, { type GenUXGapName } from './GenUXFlex';
import { GenUXCol, GenUXRow } from './GenUXGrid';
import GenUXIcon from './GenUXIcon';
import Input from './GenUXInput';
import GenUXProvider from './GenUXProvider';
import Segmented from './GenUXSegmented';
import { TweakerSettings } from './GenUXTweaker';
import { useI18n } from './useI18n';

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
    <section id={id} className="genux-grid-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function GridExamples() {
  const { t, locale } = useI18n();
  const id = useId();
  const [mainSpan, setMainSpan] = useState(16);
  const [gap, setGap] = useState<GenUXGapName>('md');
  const [align, setAlign] = useState<'stretch' | 'top'>('stretch');
  const [team, setTeam] = useState('all');
  const money = (value: number) =>
    new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
      style: 'currency',
      currency: 'EUR',
    }).format(value);
  const lines = [
    { key: 'desk', name: t('Standing desk, oak'), amount: 1, price: 480 },
    { key: 'lamp', name: t('Desk lamp'), amount: 2, price: 64 },
    { key: 'cable', name: t('Cable tray'), amount: 2, price: 18.5 },
  ];
  const goods = lines.reduce((sum, line) => sum + line.amount * line.price, 0);
  const figures = [
    { key: 'open', icon: 'folder', label: t('Open orders'), value: '24' },
    { key: 'today', icon: 'calendar-blank', label: t('Leaving today'), value: '9' },
    { key: 'late', icon: 'bell', label: t('Waiting for stock'), value: '3' },
    { key: 'month', icon: 'chart-bar', label: t('Sent this month'), value: '186' },
  ];
  const teams = [
    { key: 'all', label: t('All teams') },
    { key: 'design', label: t('Design') },
    { key: 'support', label: t('Support') },
  ];
  const tasks = [
    { key: 'icons', team: 'design', title: t('Redraw the order icons') },
    { key: 'reply', team: 'support', title: t('Answer the delivery question') },
    { key: 'empty', team: 'design', title: t('Write the empty basket page') },
    { key: 'refund', team: 'support', title: t('Check two refunds') },
  ];
  const shown = tasks.filter(task => team === 'all' || task.team === team);

  return (
    <div className="genux-grid-demo" data-demo="grid">
      <TweakerSettings title="Grid">
        <label className="playground-control" htmlFor={`${id}-main`}>
          {t('Main column')}
          <Select
            id={`${id}-main`}
            value={mainSpan}
            onChange={setMainSpan}
            options={[12, 14, 16, 18].map(value => ({ value, label: `${value} / 24` }))}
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
        <label className="playground-control" htmlFor={`${id}-align`}>
          {t('Column height')}
          <Select
            id={`${id}-align`}
            value={align}
            onChange={setAlign}
            options={[
              { value: 'stretch', label: t('Same height') },
              { value: 'top', label: t('As tall as the content') },
            ]}
          />
        </label>
      </TweakerSettings>
      <nav className="genux-grid-demo-navigation" aria-label={t('Grid examples')}>
        <a href="#grid-main-section">{t('Main and side')}</a>
        <a href="#grid-figures-section">{t('Columns per screen size')}</a>
        <a href="#grid-address-section">{t('Fields in one form')}</a>
        <a href="#grid-panel-section">{t('Fixed side, flexible main')}</a>
      </nav>

      <Section
        id="grid-main-section"
        eyebrow={t('01 · Divide by 24')}
        title={t('Main and side')}
        text={t(
          'The order takes {main} of 24 parts and the summary the rest. Below 768 px both take the full width.',
          { main: mainSpan },
        )}
      >
        <ExamplePreview id="grid-main-side" title={t('Main and side')}>
          <GenUXRow gap={gap} align={align === 'top' ? 'top' : undefined}>
            <GenUXCol span={{ xs: 24, md: mainSpan }}>
              <div className="genux-grid-demo-panel">
                <GenUXFlex justify="space-between" align="center" gap="sm" wrap>
                  <h4>{t('Order 1048')}</h4>
                  <GenUXBadge kind="label" tone="info" label={t('Being packed')} />
                </GenUXFlex>
                <ul className="genux-grid-demo-lines">
                  {lines.map(line => (
                    <li key={line.key}>
                      <GenUXFlex justify="space-between" gap="md">
                        <span>
                          {line.name} <span className="genux-grid-demo-muted">× {line.amount}</span>
                        </span>
                        <span className="genux-grid-demo-number">
                          {money(line.amount * line.price)}
                        </span>
                      </GenUXFlex>
                    </li>
                  ))}
                </ul>
              </div>
            </GenUXCol>
            <GenUXCol span={{ xs: 24, md: 24 - mainSpan }}>
              <div className="genux-grid-demo-panel genux-grid-demo-quiet">
                <h4>{t('Summary')}</h4>
                <dl className="genux-grid-demo-facts">
                  <div>
                    <dt>{t('Goods')}</dt>
                    <dd>{money(goods)}</dd>
                  </div>
                  <div>
                    <dt>{t('Delivery')}</dt>
                    <dd>{money(12)}</dd>
                  </div>
                  <div>
                    <dt>{t('Total')}</dt>
                    <dd>{money(goods + 12)}</dd>
                  </div>
                </dl>
              </div>
            </GenUXCol>
          </GenUXRow>
        </ExamplePreview>
      </Section>

      <Section
        id="grid-figures-section"
        eyebrow={t('02 · Follow the screen')}
        title={t('Columns per screen size')}
        text={t(
          'One column on a phone, two from 600 px and four from 960 px. The gap grows with the screen too.',
        )}
      >
        <ExamplePreview id="grid-figures" title={t('Columns per screen size')}>
          <GenUXRow gap={{ xs: 'sm', lg: 'md' }} role="list" aria-label={t('Orders today')}>
            {figures.map(figure => (
              <GenUXCol key={figure.key} span={{ xs: 24, sm: 12, lg: 6 }} role="listitem">
                <div className="genux-grid-demo-panel genux-grid-demo-figure">
                  <GenUXIcon name={figure.icon} />
                  <span className="genux-grid-demo-muted">{figure.label}</span>
                  <span className="genux-grid-demo-value">{figure.value}</span>
                </div>
              </GenUXCol>
            ))}
          </GenUXRow>
        </ExamplePreview>
      </Section>

      <Section
        id="grid-address-section"
        eyebrow={t('03 · Match the content')}
        title={t('Fields in one form')}
        text={t(
          'Each field gets the width its answer needs, and the Tab order follows the reading order.',
        )}
      >
        <ExamplePreview id="grid-address" title={t('Fields in one form')}>
          <form onSubmit={event => event.preventDefault()}>
            <fieldset className="genux-form-section">
              <legend className="genux-form-section-legend">{t('Delivery address')}</legend>
              <GenUXRow gap="md">
                {[
                  {
                    key: 'first',
                    label: t('First name'),
                    value: 'Elif',
                    span: 12,
                    fill: 'given-name',
                  },
                  {
                    key: 'last',
                    label: t('Last name'),
                    value: 'Demir',
                    span: 12,
                    fill: 'family-name',
                  },
                  {
                    key: 'street',
                    label: t('Street and number'),
                    value: 'Bağdat Caddesi 214',
                    span: 24,
                    fill: 'street-address',
                  },
                  {
                    key: 'code',
                    label: t('Postal code'),
                    value: '34728',
                    span: 8,
                    fill: 'postal-code',
                  },
                  {
                    key: 'city',
                    label: t('City'),
                    value: 'İstanbul',
                    span: 16,
                    fill: 'address-level2',
                  },
                ].map(field => (
                  <GenUXCol key={field.key} span={{ xs: 24, sm: field.span }}>
                    <GenUXFlex orientation="vertical" gap="xs">
                      <label htmlFor={`${id}-${field.key}`}>{field.label}</label>
                      <Input
                        id={`${id}-${field.key}`}
                        defaultValue={field.value}
                        autoComplete={field.fill}
                      />
                    </GenUXFlex>
                  </GenUXCol>
                ))}
              </GenUXRow>
            </fieldset>
          </form>
        </ExamplePreview>
      </Section>

      <Section
        id="grid-panel-section"
        eyebrow={t('04 · Fix one side')}
        title={t('Fixed side, flexible main')}
        text={t(
          'The filter column keeps 240 px and the list takes what is left. Below 768 px the filter moves above the list.',
        )}
      >
        <ExamplePreview id="grid-fixed-side" title={t('Fixed side, flexible main')}>
          <GenUXRow gap="lg">
            <GenUXCol flex={{ xs: '100%', md: '240px' }}>
              <Segmented
                aria-label={t('Filter by team')}
                block
                vertical
                value={team}
                onChange={setTeam}
                options={teams.map(item => ({ value: item.key, label: item.label }))}
              />
            </GenUXCol>
            <GenUXCol flex={{ xs: '100%', md: '1 1 0' }}>
              <div className="genux-grid-demo-panel">
                <h4>{t('Tasks')}</h4>
                <ul className="genux-grid-demo-lines" aria-live="polite">
                  {shown.map(task => (
                    <li key={task.key}>{task.title}</li>
                  ))}
                </ul>
              </div>
            </GenUXCol>
          </GenUXRow>
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function GridDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <GridExamples />
    </GenUXProvider>
  );
}
