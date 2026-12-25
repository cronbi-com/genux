import { useId, useState, type ReactNode } from 'react';
import { Select, Switch } from 'antd';
import ExamplePreview from './ExamplePreview';
import GenUXBadge from './GenUXBadge';
import GenUXMenu, { type GenUXMenuItem, type GenUXMenuMode } from './GenUXMenu';
import GenUXProvider from './GenUXProvider';
import { TweakerSettings } from './GenUXTweaker';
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
    <section id={id} className="genux-menu-demo-section" aria-labelledby={`${id}-title`}>
      <header>
        <p className="eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{text}</p>
      </header>
      {children}
    </section>
  );
}

function MenuExamples() {
  const { t } = useI18n();
  const id = useId();
  const [mode, setMode] = useState<GenUXMenuMode>('inline');
  const [collapsed, setCollapsed] = useState(false);
  const [icons, setIcons] = useState(true);
  const [place, setPlace] = useState('harbor');
  const [shopPage, setShopPage] = useState('orders');
  const [guide, setGuide] = useState('');
  const [account, setAccount] = useState('profile');
  const rail = collapsed && mode === 'inline';

  const icon = <Name extends string>(name: Name) => (icons ? name : undefined);
  const places: GenUXMenuItem[] = [
    { key: 'overview', label: t('Overview'), icon: icon('house') },
    {
      key: 'projects',
      label: t('Projects'),
      icon: icon('folder'),
      children: [
        { key: 'harbor', label: t('Harbor office refit') },
        { key: 'website', label: t('Website refresh') },
        { key: 'move', label: t('Office move') },
      ],
    },
    { key: 'calendar', label: t('Calendar'), icon: icon('calendar-blank') },
    { key: 'team', label: t('Team'), icon: icon('users') },
    { type: 'divider' },
    { key: 'reports', label: t('Reports'), icon: icon('chart-bar') },
    { key: 'billing', label: t('Billing'), icon: icon('lock-simple'), disabled: true },
  ];
  const placeText: Record<string, { title: string; text: string }> = {
    overview: { title: t('Overview'), text: t('Three things to look at today.') },
    harbor: { title: t('Harbor office refit'), text: t('The electrician comes on Thursday.') },
    website: { title: t('Website refresh'), text: t('Two pages still need a photo.') },
    move: { title: t('Office move'), text: t('The boxes arrive next week.') },
    calendar: { title: t('Calendar'), text: t('No meetings this afternoon.') },
    team: { title: t('Team'), text: t('People who work in this space.') },
    reports: { title: t('Reports'), text: t('Numbers the team checks every week.') },
  };
  const page = placeText[place] ?? placeText.overview!;

  const shopItems: GenUXMenuItem[] = [
    { key: 'orders', label: t('Orders') },
    {
      key: 'customers',
      label: t('Customers'),
      children: [
        { key: 'companies', label: t('Companies') },
        { key: 'private', label: t('Private customers') },
      ],
    },
    { key: 'products', label: t('Products') },
    { key: 'stock', label: t('Inventory') },
    { key: 'suppliers', label: t('Suppliers') },
    { key: 'returns', label: t('Returns') },
    { key: 'invoices', label: t('Invoices') },
  ];
  const shopNames: Record<string, string> = {
    orders: t('Orders'),
    companies: t('Companies'),
    private: t('Private customers'),
    products: t('Products'),
    stock: t('Inventory'),
    suppliers: t('Suppliers'),
    returns: t('Returns'),
    invoices: t('Invoices'),
  };

  const guides: Record<string, { label: string; href: string }> = {
    start: { label: t('Getting started'), href: '/getting-started/' },
    tokens: { label: t('Design tokens'), href: '/tokens/' },
    dropdown: { label: t('Dropdown'), href: '/components/dropdown/' },
    steps: { label: t('Steps'), href: '/components/steps/' },
    native: { label: t('Ant Design reference'), href: 'https://ant.design/components/menu/' },
  };
  const guideLink = (key: string): GenUXMenuItem => ({ key, ...guides[key]! });

  const accountText: Record<string, string> = {
    profile: t('Your name and photo.'),
    email: t('A summary of your messages every morning.'),
    phone: t('A text message for urgent changes.'),
    password: t('Last changed in October.'),
    devices: t('Two devices are signed in.'),
    leave: t('Leaving is only shown here. Nothing is deleted.'),
  };

  return (
    <div className="genux-menu-demo" data-demo="menu">
      <TweakerSettings title="Menu">
        <label className="playground-control" htmlFor={`${id}-mode`}>
          {t('Menu layout')}
          <Select
            id={`${id}-mode`}
            data-menu-mode
            value={mode}
            onChange={setMode}
            options={[
              { value: 'inline', label: t('Inline') },
              { value: 'vertical', label: t('Vertical') },
              { value: 'horizontal', label: t('Horizontal') },
            ]}
          />
        </label>
        <label className="control-row">
          <Switch
            data-menu-collapsed
            checked={rail}
            disabled={mode !== 'inline'}
            onChange={setCollapsed}
            aria-label={t('Collapse to icons')}
          />
          {t('Collapse to icons')}
        </label>
        <label className="control-row">
          <Switch
            data-menu-icons
            checked={icons}
            onChange={setIcons}
            aria-label={t('Show icons')}
          />
          {t('Show icons')}
        </label>
      </TweakerSettings>
      <nav className="genux-menu-demo-links" aria-label={t('Menu examples')}>
        <a href="#menu-places">{t('Places in a workspace')}</a>
        <a href="#menu-bar">{t('A bar that fits')}</a>
        <a href="#menu-addresses">{t('Items with an address')}</a>
        <a href="#menu-beside">{t('Submenus beside the list')}</a>
      </nav>
      <Section
        id="menu-places"
        eyebrow={t('01 · Know where you are')}
        title={t('Places in a workspace')}
        text={t(
          'The current page keeps its mark while branches open and close. Billing is visible but not available yet.',
        )}
      >
        <ExamplePreview id="menu-workspace-places" title={t('Places in a workspace')}>
          <div className="genux-menu-demo-frame" data-layout={mode}>
            <div className="genux-menu-demo-side" data-rail={rail || undefined}>
              <GenUXMenu
                label={t('Workspace sections')}
                mode={mode}
                collapsed={mode === 'inline' ? collapsed : undefined}
                items={places}
                defaultOpenKeys={['projects']}
                selectedKey={place}
                onSelect={setPlace}
              />
            </div>
            <div className="genux-menu-demo-page">
              <h4>{page.title}</h4>
              <p>{page.text}</p>
            </div>
          </div>
        </ExamplePreview>
      </Section>
      <Section
        id="menu-bar"
        eyebrow={t('02 · Use the width you have')}
        title={t('A bar that fits')}
        text={t('Entries that do not fit move into More. Choose a smaller screen to see it.')}
      >
        <ExamplePreview id="menu-shop-bar" title={t('A bar that fits')}>
          <div className="genux-menu-demo-frame" data-layout="horizontal">
            <div className="genux-menu-demo-side">
              <GenUXMenu
                label={t('Shop office')}
                mode="horizontal"
                items={shopItems}
                selectedKey={shopPage}
                onSelect={setShopPage}
              />
            </div>
            <div className="genux-menu-demo-page">
              <h4>{shopNames[shopPage]}</h4>
              <p>{t('Nothing needs an answer here today.')}</p>
            </div>
          </div>
        </ExamplePreview>
      </Section>
      <Section
        id="menu-addresses"
        eyebrow={t('03 · Let people open and share a page')}
        title={t('Items with an address')}
        text={t(
          'These items are real links: open one in a new tab or copy its address. A plain click stays on this page and shows the address instead.',
        )}
      >
        <ExamplePreview id="menu-guide-links" title={t('Items with an address')}>
          <div className="genux-menu-demo-frame">
            <div className="genux-menu-demo-side">
              <GenUXMenu
                label={t('Guides')}
                selectedKey={guide}
                onSelect={(key, event) => {
                  event.preventDefault();
                  setGuide(key);
                }}
                items={[
                  {
                    type: 'group',
                    key: 'basics',
                    label: t('Basics'),
                    children: [guideLink('start'), guideLink('tokens')],
                  },
                  {
                    type: 'group',
                    key: 'components',
                    label: t('Components'),
                    children: [guideLink('dropdown'), guideLink('steps')],
                  },
                  { type: 'divider' },
                  guideLink('native'),
                ]}
              />
            </div>
            <div className="genux-menu-demo-page" role="status">
              <h4>{guides[guide]?.label ?? t('Choose a guide')}</h4>
              <p>{guides[guide]?.href ?? t('Its address appears here.')}</p>
            </div>
          </div>
        </ExamplePreview>
      </Section>
      <Section
        id="menu-beside"
        eyebrow={t('04 · Keep a long list short')}
        title={t('Submenus beside the list')}
        text={t(
          'A vertical menu opens its branches in a popup. Leaving is marked as a step with consequences.',
        )}
      >
        <ExamplePreview id="menu-account-list" title={t('Submenus beside the list')}>
          <div className="genux-menu-demo-frame">
            <div className="genux-menu-demo-side">
              <GenUXMenu
                label={t('Account')}
                mode="vertical"
                selectedKey={account}
                onSelect={setAccount}
                items={[
                  { key: 'profile', label: t('Profile'), icon: 'user' },
                  {
                    key: 'notifications',
                    label: t('Notifications'),
                    icon: 'bell',
                    children: [
                      { key: 'email', label: t('Email') },
                      { key: 'phone', label: t('Phone') },
                    ],
                  },
                  {
                    key: 'security',
                    label: t('Security'),
                    icon: 'lock-simple',
                    children: [
                      { key: 'password', label: t('Password') },
                      { key: 'devices', label: t('Signed-in devices') },
                    ],
                  },
                  { type: 'divider' },
                  { key: 'leave', label: t('Leave workspace'), icon: 'trash', danger: true },
                ]}
              />
            </div>
            <div className="genux-menu-demo-page">
              <h4>{t('Account')}</h4>
              <p>{accountText[account]}</p>
              {account === 'password' && (
                <GenUXBadge variant="soft" tone="success" label={t('Two-step sign-in is on')} />
              )}
            </div>
          </div>
        </ExamplePreview>
      </Section>
    </div>
  );
}

export default function MenuDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GenUXProvider appearance={documentation ? 'docs' : 'approved'}>
      <MenuExamples />
    </GenUXProvider>
  );
}
