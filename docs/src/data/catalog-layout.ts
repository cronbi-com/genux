import type { ComponentDoc } from './catalog';

export const layoutComponents: ComponentDoc[] = [
  {
    slug: 'layout',
    title: 'Layout',
    summary:
      'Place the header, sidebar, content and footer of a page or a large panel. The sidebar collapses to a rail and becomes a bar when the layout itself is narrow.',
    antdComponent: 'Layout · Header · Sider · Content · Footer',
    category: 'Layout',
    sourceUrl: 'https://ant.design/components/layout/',
    whenToUse: [
      'To frame a page or a large panel with a header, a sidebar, content and a footer.',
      'Layout follows its own width, so one frame works as a full page and inside a smaller panel.',
      'Use AdaptiveShell once, around a whole application, when its screens change between phone, tablet, desktop and TV. Use Layout for the structure inside a screen.',
      'Use AdaptiveSider when a native Ant Design Layout should follow the window width. GenUXLayoutSider follows the width of its own layout.',
      'Use Splitter when people should set the size of two panels, and Drawer when extra content may cover the page.',
    ],
    examples: [
      {
        id: 'page-frame',
        title: 'Page frame with a menu',
        description:
          'The Layout fills the window and its content is the main landmark of the page. The Menu reads the collapsed state from the sidebar.',
        code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import {
  GenUXLayout,
  GenUXLayoutContent,
  GenUXLayoutFooter,
  GenUXLayoutHeader,
  GenUXLayoutSider,
} from '../src/react/GenUXLayout';
import GenUXMenu from '../src/react/GenUXMenu';
import '../src/styles/genux-layout.css';
import '../src/styles/genux-menu.css';

export default function PageFrame() {
  const [section, setSection] = useState('overview');
  return <GenUXProvider appearance="docs">
    <GenUXLayout style={{ minHeight: '100dvh' }}>
      <GenUXLayoutHeader>GenUX Studio</GenUXLayoutHeader>
      <GenUXLayout>
        <GenUXLayoutSider label="Workspace" collapsible>
          <GenUXMenu
            label="Workspace sections"
            selectedKey={section}
            onSelect={setSection}
            items={[
              { key: 'overview', label: 'Overview', icon: 'house' },
              { key: 'team', label: 'Team', icon: 'users' },
            ]}
          />
        </GenUXLayoutSider>
        <GenUXLayoutContent main>
          <h1>{section === 'team' ? 'Team' : 'Overview'}</h1>
        </GenUXLayoutContent>
      </GenUXLayout>
      <GenUXLayoutFooter>GenUX Studio</GenUXLayoutFooter>
    </GenUXLayout>
  </GenUXProvider>;
}`,
      },
      {
        id: 'controlled',
        title: 'Sidebar controlled by the page',
        description:
          'The page owns the collapsed state, so its own button and the sidebar toggle stay in step. Hidden content stays mounted.',
        code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXButton from '../src/react/GenUXButton';
import {
  GenUXLayout,
  GenUXLayoutContent,
  GenUXLayoutSider,
} from '../src/react/GenUXLayout';
import '../src/styles/genux-layout.css';

export default function ControlledSider() {
  const [collapsed, setCollapsed] = useState(false);
  return <GenUXProvider appearance="docs">
    <GenUXLayout>
      <GenUXLayoutSider
        label="Chapters"
        collapsible
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        collapsedContent="hide"
      >
        <ol><li>Introduction</li><li>What changed</li></ol>
      </GenUXLayoutSider>
      <GenUXLayoutContent label="Release notes">
        <GenUXButton
          text={collapsed ? 'Show chapters' : 'Focus on writing'}
          onClick={() => setCollapsed(value => !value)}
        />
      </GenUXLayoutContent>
    </GenUXLayout>
  </GenUXProvider>;
}`,
      },
      {
        id: 'end-sider',
        title: 'Details after the content',
        description:
          'An end sidebar is written after the content and keeps its toggle on the outer edge. The nested layout gives the list its own header.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import {
  GenUXLayout,
  GenUXLayoutContent,
  GenUXLayoutHeader,
  GenUXLayoutSider,
} from '../src/react/GenUXLayout';
import '../src/styles/genux-layout.css';

export default function ListAndDetails() {
  return <GenUXProvider appearance="docs">
    <GenUXLayout stackBelow={720}>
      <GenUXLayout>
        <GenUXLayoutHeader>Orders</GenUXLayoutHeader>
        <GenUXLayoutContent label="Orders">PO-2041 · Aster Workshop</GenUXLayoutContent>
      </GenUXLayout>
      <GenUXLayoutSider
        label="Order details"
        placement="end"
        collapsible
        defaultCollapsed
        collapsedContent="hide"
        width={320}
      >
        <p>Pending approval</p>
      </GenUXLayoutSider>
    </GenUXLayout>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'Five named exports of GenUXLayout.tsx wrap the parts of the installed Ant Design 6.6.6 Layout. Every part also accepts the standard HTML attributes.',
    api: [
      {
        property: 'GenUXLayout.stackBelow',
        type: 'number',
        defaultValue: '640',
        description:
          'Own width in CSS px under which a sidebar stacks with the content. 0 always keeps the columns.',
      },
      {
        property: 'GenUXLayout.hasSider',
        type: 'boolean',
        defaultValue: 'Detected',
        description:
          'Set it when the sidebar is wrapped in another component, so the server already renders a row.',
      },
      {
        property: 'GenUXLayoutContent.main',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Renders the one main landmark of the page instead of a plain block.',
      },
      {
        property: 'GenUXLayoutContent.label',
        type: 'string',
        defaultValue: '—',
        description: 'Names the content. Without main it becomes a named region.',
      },
      {
        property: 'GenUXLayoutContent.flush',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Removes the inner spacing, for tables, maps and nested layouts.',
      },
      {
        property: 'GenUXLayoutSider.label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Name of the complementary region, of its toggle and of the visible heading.',
      },
      {
        property: 'GenUXLayoutSider.title',
        type: 'ReactNode',
        defaultValue: 'label',
        description:
          'Other visible heading beside the toggle. It also shows a heading without a toggle.',
      },
      {
        property: 'GenUXLayoutSider.collapsible',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Adds the toggle.',
      },
      {
        property: 'GenUXLayoutSider.collapsed',
        type: 'boolean',
        defaultValue: '—',
        description: 'Controlled state. The page then decides on narrow layouts too.',
      },
      {
        property: 'GenUXLayoutSider.defaultCollapsed',
        type: 'boolean',
        defaultValue: 'false',
        description: 'First state on a wide layout when the sidebar keeps its own state.',
      },
      {
        property: 'GenUXLayoutSider.onCollapsedChange',
        type: '(collapsed: boolean) => void',
        defaultValue: '—',
        description: 'Runs when a person uses the toggle, never because the width changed.',
      },
      {
        property: 'GenUXLayoutSider.placement',
        type: "'start' | 'end'",
        defaultValue: "'start'",
        description:
          'Outer edge for the toggle and the dividing line. Write an end sidebar after the content.',
      },
      {
        property: 'GenUXLayoutSider.width',
        type: 'number | string',
        defaultValue: 'Size profile',
        description: 'Open width in CSS px or a length. The size profile gives 216, 252 or 288 px.',
      },
      {
        property: 'GenUXLayoutSider.collapsedWidth',
        type: 'number | string',
        defaultValue: 'Size profile',
        description:
          'Collapsed width in CSS px or a length. The size profile gives 64, 72 or 80 px.',
      },
      {
        property: 'GenUXLayoutSider.collapsedContent',
        type: "'keep' | 'hide'",
        defaultValue: "'keep'",
        description:
          'keep leaves a rail for a Menu with icons. hide keeps other content mounted but hidden.',
      },
    ],
    nativeApi: [
      {
        property: 'Layout.hasSider',
        type: 'boolean',
        defaultValue: '—',
        description:
          'Row direction for a sidebar. The adapter sets it in the server markup and turns it off while stacked.',
      },
      {
        property: 'Layout.Sider.collapsible / Layout.Sider.collapsed',
        type: 'boolean / boolean',
        defaultValue: 'false / —',
        description: 'Native state, always controlled by the adapter and read by a Menu inside.',
      },
      {
        property: 'Layout.Sider.trigger',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'Set to null; the shared icon button replaces the native trigger.',
      },
      {
        property: 'Layout.Sider.width / Layout.Sider.collapsedWidth',
        type: 'number | string / number | string',
        defaultValue: '200 / 80',
        description: 'Native column widths, filled from the size profile.',
      },
      {
        property: 'Layout.Sider.theme',
        type: "'light' | 'dark'",
        defaultValue: "'dark'",
        description: 'Fixed to light; surface and text colors come from the GenUX roles.',
      },
      {
        property: 'Layout.Sider.breakpoint / Layout.Sider.onBreakpoint',
        type: 'Breakpoint / (broken: boolean) => void',
        defaultValue: '— / —',
        description: 'Not used. They follow the window, while this layout follows its own width.',
      },
    ],
    accessibility: [
      'A page has one main landmark. Set main on the content that fills the page; elsewhere the content is a plain block, or a named region when it has a label.',
      'The sidebar is a complementary region named by its label. Its toggle keeps one name and announces expanded or collapsed.',
      'Collapsing keeps keyboard focus on the toggle. When focused content disappears, focus moves to the toggle.',
      'Write an end sidebar after the content, so the reading order matches the picture.',
    ],
    notes: [
      'Uses the installed Ant Design Layout and its own Sider, so a Menu inside collapses with it without extra props.',
      'Below 640 CSS px of its own width the layout stacks: the sidebar becomes a closed bar above or below the content. Opening it there does not change the choice made on a wide layout.',
      'When the page sets collapsed, it owns the state at every width, including the stacked bar.',
      'Only the sidebar width, its heading and colors ease, with the shared timing in both directions. Reduced motion changes them at once.',
    ],
  },
];
