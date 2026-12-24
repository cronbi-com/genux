import type { ComponentDoc } from './catalog';

/** Menu entry; GenUXMenu composes native Menu with the shared navigation look. */
export const menuComponents: ComponentDoc[] = [
  {
    slug: 'menu',
    title: 'Menu',
    summary:
      'Show the places a person can go to and mark where they are. The same list works beside the page, as a bar above it, or as a rail of icons.',
    antdComponent: 'Menu',
    category: 'Navigation',
    sourceUrl: 'https://ant.design/components/menu/',
    whenToUse: [
      'For the main sections of an application, in a sidebar or in a bar at the top.',
      'Group long lists, or put related pages into a branch, so people scan names instead of reading everything.',
      'Use Dropdown for actions on one thing, Tabs for views of one subject, and Breadcrumb for the way back.',
    ],
    examples: [
      {
        id: 'places',
        title: 'Sections with a branch',
        description:
          'The page owns selectedKey. defaultOpenKeys opens a branch at the start, and the current item keeps its mark when its branch closes.',
        code: `import { useState } from 'react';
import GenUXMenu from '../src/react/GenUXMenu';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-menu.css';

export default function WorkspaceMenu() {
  const [place, setPlace] = useState('harbor');
  return <GenUXProvider appearance="docs">
    <GenUXMenu label="Workspace sections" selectedKey={place} onSelect={setPlace}
      defaultOpenKeys={['projects']}
      items={[
        { key: 'overview', label: 'Overview', icon: 'house' },
        { key: 'projects', label: 'Projects', icon: 'folder', children: [
          { key: 'harbor', label: 'Harbor office refit' },
          { key: 'website', label: 'Website refresh' },
        ] },
        { type: 'divider' },
        { key: 'billing', label: 'Billing', icon: 'lock-simple', disabled: true },
      ]} />
  </GenUXProvider>;
}`,
      },
      {
        id: 'links',
        title: 'Real links in a client router',
        description:
          'An item with href is a link. The second argument of onSelect is the event: preventDefault keeps the page and lets a router open the address. Opening in a new tab never changes the current item.',
        code: `import { useState } from 'react';
import GenUXMenu from '../src/react/GenUXMenu';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-menu.css';

export default function GuideMenu() {
  const [guide, setGuide] = useState('start');
  return <GenUXProvider appearance="docs">
    <GenUXMenu label="Guides" mode="horizontal" selectedKey={guide}
      onSelect={(key, event) => {
        event.preventDefault();
        setGuide(key);
      }}
      items={[
        { key: 'start', label: 'Getting started', href: '/getting-started/' },
        { key: 'tokens', label: 'Design tokens', href: '/tokens/' },
      ]} />
  </GenUXProvider>;
}`,
      },
      {
        id: 'sidebar',
        title: 'Rail of icons in a sidebar',
        description:
          'GenUXLayoutSider decides when the menu collapses, so collapsed stays out. Give every first-level item an icon; without one the rail shows its first letter.',
        code: `import { useState } from 'react';
import { GenUXLayout, GenUXLayoutContent, GenUXLayoutSider } from '../src/react/GenUXLayout';
import GenUXMenu from '../src/react/GenUXMenu';
import GenUXProvider from '../src/react/GenUXProvider';
import '../src/styles/genux-layout.css';
import '../src/styles/genux-menu.css';

export default function WorkspaceFrame() {
  const [place, setPlace] = useState('overview');
  return <GenUXProvider appearance="docs">
    <GenUXLayout>
      <GenUXLayoutSider label="Workspace" collapsible>
        <GenUXMenu label="Workspace sections" selectedKey={place} onSelect={setPlace}
          items={[
            { key: 'overview', label: 'Overview', icon: 'house' },
            { key: 'team', label: 'Team', icon: 'users' },
          ]} />
      </GenUXLayoutSider>
      <GenUXLayoutContent label="Page">{place}</GenUXLayoutContent>
    </GenUXLayout>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXMenu composes installed native Ant Design 6.6.6 Menu. Selection, branches, popups, arrow keys and overflow are native; the wrapper adds a name, real links, GenUX icons and the shared look.',
    api: [
      {
        property: 'label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Names the menu for assistive technology.',
      },
      {
        property: 'items',
        type: 'readonly GenUXMenuItem[]',
        defaultValue: 'Required',
        description:
          'Items, branches with children, groups and dividers. An item has key, label and optional icon and disabled.',
      },
      {
        property: 'mode',
        type: "'inline' | 'vertical' | 'horizontal'",
        defaultValue: "'inline'",
        description:
          'Inline opens branches inside the list, vertical opens them in a popup beside it, and horizontal is a bar.',
      },
      {
        property: 'selectedKey / defaultSelectedKey',
        type: 'string / string',
        defaultValue: '— / —',
        description:
          'selectedKey makes the current item controlled. Without it the menu keeps the last choice itself.',
      },
      {
        property: 'onSelect',
        type: '(key: string, event: MouseEvent | KeyboardEvent) => void',
        defaultValue: '—',
        description:
          'Called for every chosen item, also for the current one. Not called when a link opens in a new tab.',
      },
      {
        property: 'openKeys / defaultOpenKeys',
        type: 'readonly string[] / readonly string[]',
        defaultValue: '— / []',
        description:
          'Open branches. Leave openKeys out when branches should return after the menu was collapsed.',
      },
      {
        property: 'onOpenChange',
        type: '(keys: string[]) => void',
        defaultValue: '—',
        description:
          'Called with the open branches. A menu that collapses reports an empty list once.',
      },
      {
        property: 'collapsed',
        type: 'boolean',
        defaultValue: 'From GenUXLayoutSider',
        description:
          'Inline mode only: one icon per row, names in a tooltip and branches in a popup.',
      },
      {
        property: 'item.href / item.target',
        type: 'string / HTMLAttributeAnchorTarget',
        defaultValue: '— / —',
        description: 'Makes an item without children a real link over the whole row.',
      },
      {
        property: 'item.danger',
        type: 'boolean',
        defaultValue: 'false',
        description:
          'Marks an item with consequences by color. The label must say what happens as well.',
      },
    ],
    nativeApi: [
      {
        property: 'selectedKeys / onClick',
        type: 'string[] / (info: MenuInfo) => void',
        defaultValue: '[] / —',
        description: 'Native selection and click behind selectedKey and onSelect.',
      },
      {
        property: 'inlineCollapsed',
        type: 'boolean',
        defaultValue: '—',
        description: 'Native collapsed state. Inside a Sider, Ant Design reads it from the Sider.',
      },
      {
        property: 'triggerSubMenuAction',
        type: "'hover' | 'click'",
        defaultValue: "'hover'",
        description: 'The wrapper uses click, so a popup never opens just by passing over it.',
      },
      {
        property: 'overflowedIndicator / expandIcon',
        type: 'ReactNode / ReactNode | function',
        defaultValue: '<EllipsisOutlined /> / —',
        description: 'The wrapper shows the word More and GenUX arrows.',
      },
      {
        property: 'motion / tooltip',
        type: 'CSSMotionProps / false | TooltipProps',
        defaultValue: '— / —',
        description:
          'Popups fade and inline branches grow with the shared timing; reduced motion switches at once. The tooltip of a collapsed item also opens on keyboard focus.',
      },
    ],
    accessibility: [
      'Tab reaches the current item, a second Tab leaves the menu and closes an open popup.',
      'Up and Down move in a list, Left and Right in a bar. Home and End reach the first and last item. Disabled items are skipped.',
      'Enter or Space chooses an item or opens a branch. Right opens and Left or Escape closes a popup, and focus returns to its title.',
      'The current item is marked by text color, tint and one edge, and announced as the current page.',
      'Keyboard focus uses one start edge, never a ring. Collapsed items keep their full names. Text stays at least 14 CSS px in Outfit.',
    ],
    notes: [
      'Rows follow the shared size profile: 48, 56 and 64 px. Colors, radius and motion come from the central roles.',
      'Entries that do not fit into a bar move into More. The entry that holds the current page carries the mark.',
      'Long names wrap in a list. In a bar they stay on one line, so keep them short.',
      'The menu is not a landmark. Place it inside a named sidebar or nav element.',
    ],
  },
];
