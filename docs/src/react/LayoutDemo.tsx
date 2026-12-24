import { useId, useState } from 'react';
import { Select, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXAvatar from './GenUXAvatar';
import GenUXBadge from './GenUXBadge';
import GenUXButton from './GenUXButton';
import Input from './GenUXInput';
import {
  GenUXLayout,
  GenUXLayoutContent,
  GenUXLayoutFooter,
  GenUXLayoutHeader,
  GenUXLayoutSider,
} from './GenUXLayout';
import GenUXMenu from './GenUXMenu';
import GenUXProvider from './GenUXProvider';
import GenUXSegmented from './GenUXSegmented';
import { TweakerSettings } from './GenUXTweaker';
import { useI18n } from './useI18n';

type Tone = 'neutral' | 'success' | 'warning' | 'info';
type Row = { name: string; status: string; tone: Tone };
type ChapterKey = 'intro' | 'changes' | 'issues';

function LayoutExamples() {
  const { t, locale } = useI18n();
  const id = useId();
  const money = (value: number) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }).format(value);
  const [placement, setPlacement] = useState<'start' | 'end'>('start');
  const [showFooter, setShowFooter] = useState(true);
  const [section, setSection] = useState('overview');
  const [chaptersCollapsed, setChaptersCollapsed] = useState(false);
  const [chapter, setChapter] = useState<ChapterKey>('intro');
  const [drafts, setDrafts] = useState<Record<ChapterKey, string>>({
    intro: '',
    changes: '',
    issues: '',
  });
  const [orderId, setOrderId] = useState('PO-2041');

  const sections: Record<string, { title: string; text: string; rows: Row[] }> = {
    overview: {
      title: t('Overview'),
      text: t('Three things to look at today.'),
      rows: [
        { name: t('Homepage draft'), status: t('Ready for review'), tone: 'info' },
        { name: t('Supplier invoice'), status: t('Pending approval'), tone: 'warning' },
        { name: t('Team calendar'), status: t('Updated'), tone: 'neutral' },
      ],
    },
    projects: {
      title: t('Projects'),
      text: t('Work that is open this month.'),
      rows: [
        { name: t('Website refresh'), status: t('In review'), tone: 'info' },
        { name: t('Office move'), status: t('Draft'), tone: 'neutral' },
      ],
    },
    reports: {
      title: t('Reports'),
      text: t('Numbers the team checks every week.'),
      rows: [
        { name: t('Monthly spending'), status: t('Ready'), tone: 'success' },
        { name: t('Open requests'), status: t('Updated'), tone: 'neutral' },
      ],
    },
    team: {
      title: t('Team'),
      text: t('People who work in this space.'),
      rows: [
        { name: 'Alex Reed', status: t('Owner'), tone: 'info' },
        { name: 'Deniz Kaya', status: t('Editor'), tone: 'neutral' },
      ],
    },
  };
  const page = sections[section] ?? sections.overview!;
  const chapters: { key: ChapterKey; label: string }[] = [
    { key: 'intro', label: t('Introduction') },
    { key: 'changes', label: t('What changed') },
    { key: 'issues', label: t('Known issues') },
  ];
  const chapterTitle = chapters.find(item => item.key === chapter)!.label;
  const orders = [
    {
      id: 'PO-2041',
      supplier: 'Aster Workshop',
      owner: 'Alex Reed',
      amount: money(1240),
      status: t('Pending approval'),
      tone: 'warning' as const,
    },
    {
      id: 'PO-2042',
      supplier: 'Birch Studio',
      owner: 'Deniz Kaya',
      amount: money(860),
      status: t('Paid'),
      tone: 'success' as const,
    },
    {
      id: 'PO-2043',
      supplier: 'Cedar Office',
      owner: 'Alex Reed',
      amount: money(315.5),
      status: t('Draft'),
      tone: 'neutral' as const,
    },
  ];
  const order = orders.find(item => item.id === orderId) ?? orders[0]!;

  // Reading order and picture agree: an end Sider is written after the content.
  const navigation = (
    <GenUXLayoutSider key="navigation" label={t('Workspace')} collapsible placement={placement}>
      <GenUXMenu
        label={t('Workspace sections')}
        selectedKey={section}
        onSelect={setSection}
        items={[
          { key: 'overview', label: t('Overview'), icon: 'house' },
          { key: 'projects', label: t('Projects'), icon: 'folder' },
          { key: 'reports', label: t('Reports'), icon: 'chart-bar' },
          { key: 'team', label: t('Team'), icon: 'users' },
          { key: 'billing', label: t('Billing'), icon: 'lock-simple', disabled: true },
        ]}
      />
    </GenUXLayoutSider>
  );
  const workspace = (
    <GenUXLayoutContent key="content" className="genux-layout-demo-page">
      <h4>{page.title}</h4>
      <p>{page.text}</p>
      <ul className="genux-layout-demo-rows">
        {page.rows.map(row => (
          <li key={row.name}>
            <span>{row.name}</span>
            <GenUXBadge label={row.status} tone={row.tone} />
          </li>
        ))}
      </ul>
    </GenUXLayoutContent>
  );

  return (
    <div className="genux-layout-demo">
      <TweakerSettings title="Layout">
        <label className="playground-control" htmlFor={`${id}-placement`}>
          {t('Sidebar side')}
          <Select
            id={`${id}-placement`}
            value={placement}
            onChange={setPlacement}
            options={[
              { value: 'start', label: t('Before the content') },
              { value: 'end', label: t('After the content') },
            ]}
          />
        </label>
        <label className="control-row">
          <Switch checked={showFooter} onChange={setShowFooter} aria-label={t('Show footer')} />
          {t('Show footer')}
        </label>
      </TweakerSettings>
      <nav className="genux-layout-demo-links" aria-label={t('Layout examples')}>
        <a href="#layout-demo-frame">{t('Application frame')}</a>
        <a href="#layout-demo-focus">{t('Room to write')}</a>
        <a href="#layout-demo-details">{t('List and details')}</a>
      </nav>

      <section
        id="layout-demo-frame"
        className="genux-layout-demo-section"
        aria-labelledby="layout-demo-frame-title"
      >
        <header>
          <p className="eyebrow">{t('01 · Give every part a place')}</p>
          <h3 id="layout-demo-frame-title">{t('Application frame')}</h3>
          <p>
            {t(
              'Collapse the sidebar to a rail of icons and the content takes the space. In a narrow frame the sidebar becomes a bar above the page.',
            )}
          </p>
        </header>
        <ExamplePreview id="layout-application-frame" title={t('Application frame')}>
          <GenUXLayout className="genux-layout-demo-frame">
            <GenUXLayoutHeader>
              <span className="genux-layout-demo-brand">GenUX Studio</span>
              <GenUXAvatar name="Alex Reed" />
            </GenUXLayoutHeader>
            <GenUXLayout>
              {placement === 'start' ? [navigation, workspace] : [workspace, navigation]}
            </GenUXLayout>
            {showFooter && (
              <GenUXLayoutFooter>
                {t('Local examples only. Nothing is saved to a server.')}
              </GenUXLayoutFooter>
            )}
          </GenUXLayout>
        </ExamplePreview>
      </section>

      <section
        id="layout-demo-focus"
        className="genux-layout-demo-section"
        aria-labelledby="layout-demo-focus-title"
      >
        <header>
          <p className="eyebrow">{t('02 · Control it from the page')}</p>
          <h3 id="layout-demo-focus-title">{t('Room to write')}</h3>
          <p>
            {t(
              'The button in the header and the toggle in the sidebar change the same state. Your text stays while the space changes.',
            )}
          </p>
        </header>
        <ExamplePreview id="layout-room-to-write" title={t('Room to write')}>
          <GenUXLayout className="genux-layout-demo-frame">
            <GenUXLayoutSider
              label={t('Chapters')}
              collapsible
              collapsed={chaptersCollapsed}
              onCollapsedChange={setChaptersCollapsed}
              collapsedContent="hide"
            >
              <GenUXMenu
                label={t('Chapters')}
                selectedKey={chapter}
                onSelect={key => setChapter(key as ChapterKey)}
                items={chapters}
              />
            </GenUXLayoutSider>
            <GenUXLayout>
              <GenUXLayoutHeader>
                <span className="genux-layout-demo-brand">{t('Release notes')}</span>
                <GenUXButton
                  fill="outline"
                  text={chaptersCollapsed ? t('Show chapters') : t('Focus on writing')}
                  onClick={() => setChaptersCollapsed(value => !value)}
                />
              </GenUXLayoutHeader>
              <GenUXLayoutContent className="genux-layout-demo-page">
                <label htmlFor={`${id}-draft`}>{chapterTitle}</label>
                <Input.TextArea
                  id={`${id}-draft`}
                  value={drafts[chapter]}
                  rows={6}
                  placeholder={t('Write in plain words. Each chapter keeps its own text.')}
                  onChange={event =>
                    setDrafts(current => ({ ...current, [chapter]: event.target.value }))
                  }
                />
              </GenUXLayoutContent>
            </GenUXLayout>
          </GenUXLayout>
        </ExamplePreview>
      </section>

      <section
        id="layout-demo-details"
        className="genux-layout-demo-section"
        aria-labelledby="layout-demo-details-title"
      >
        <header>
          <p className="eyebrow">{t('03 · Keep the details beside the list')}</p>
          <h3 id="layout-demo-details-title">{t('List and details')}</h3>
          <p>
            {t(
              'Choose an order to read its details. The panel sits after the list, also for the keyboard and screen readers.',
            )}
          </p>
        </header>
        <ExamplePreview id="layout-list-details" title={t('List and details')}>
          <GenUXLayout className="genux-layout-demo-frame">
            <GenUXLayoutContent label={t('Orders')} className="genux-layout-demo-page">
              <GenUXSegmented
                className="genux-layout-demo-orders"
                aria-label={t('Choose an order')}
                vertical
                block
                value={order.id}
                onChange={setOrderId}
                options={orders.map(item => ({
                  value: item.id,
                  label: `${item.id} · ${item.supplier}`,
                }))}
              />
            </GenUXLayoutContent>
            <GenUXLayoutSider
              label={t('Order details')}
              placement="end"
              collapsible
              collapsedContent="hide"
              width={320}
            >
              <div className="genux-layout-demo-details" aria-live="polite">
                <h4>{order.supplier}</h4>
                <GenUXBadge label={order.status} tone={order.tone} />
                <dl>
                  <div>
                    <dt>{t('Owner')}</dt>
                    <dd>{order.owner}</dd>
                  </div>
                  <div>
                    <dt>{t('Amount')}</dt>
                    <dd>{order.amount}</dd>
                  </div>
                </dl>
              </div>
            </GenUXLayoutSider>
          </GenUXLayout>
        </ExamplePreview>
      </section>
    </div>
  );
}

export default function LayoutDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <LayoutExamples />
    </GenUXProvider>
  );
}
