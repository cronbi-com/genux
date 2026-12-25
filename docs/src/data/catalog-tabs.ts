import type { ComponentDoc } from './catalog';

/** Tabs entry; GenUXTabs composes native Tabs with the shared navigation look. */
export const tabsComponents: ComponentDoc[] = [
  {
    slug: 'tabs',
    title: 'Tabs',
    summary:
      'Show one of several related views in the same place. People switch views without leaving the page, and each view keeps what they typed.',
    antdComponent: 'Tabs',
    category: 'Navigation',
    sourceUrl: 'https://ant.design/components/tabs/',
    whenToUse: [
      'To split one subject into views that people read one at a time, such as details, notes and files.',
      'Use the closable card variant when people open and close items themselves, such as records or documents.',
      'Use Menu for moving between pages, Segmented for a short choice that changes one value, and Steps for an ordered task.',
    ],
    examples: [
      {
        id: 'views',
        title: 'Views of one record',
        description:
          'The page owns activeKey. A disabled tab stays readable and is skipped by the keyboard. The extra slot holds one action beside the tab list.',
        code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXIconButton from '../src/react/GenUXIconButton';
import GenUXTabs from '../src/react/GenUXTabs';
import '../src/styles/genux-tabs.css';

export default function RecordViews() {
  const [view, setView] = useState('overview');
  return <GenUXProvider appearance="docs">
    <GenUXTabs label="Project views" activeKey={view} onChange={setView}
      items={[
        { key: 'overview', label: 'Overview', icon: 'squares-four', children: 'Harbor office refit' },
        { key: 'files', label: 'Files', icon: 'folder', children: 'Floor plan.pdf' },
        { key: 'billing', label: 'Billing', icon: 'lock-simple', disabled: true },
      ]}
      extra={{ end: <GenUXIconButton icon="plus" fill="tint" aria-label="Open files"
        onClick={() => setView('files')} /> }} />
  </GenUXProvider>;
}`,
      },
      {
        id: 'editable',
        title: 'Open and close tabs',
        description:
          'onAdd shows the add button. A closable tab needs its own closeLabel, so every close button says what it closes. The page removes the item, chooses the next open tab and gives each new tab a key of its own.',
        code: `import { useRef, useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTabs from '../src/react/GenUXTabs';
import '../src/styles/genux-tabs.css';

export default function OpenRecords() {
  const [records, setRecords] = useState([
    { key: 'aster', name: 'Aster Workshop' },
    { key: 'birch', name: 'Birch Studio' },
  ]);
  const [open, setOpen] = useState('aster');
  const created = useRef(0);
  return <GenUXProvider appearance="docs">
    <GenUXTabs label="Open records" variant="editable-card" activeKey={open} onChange={setOpen}
      items={records.map(({ key, name }, index) => index === 0
        ? { key, label: name, children: name }
        : { key, label: name, children: name, closable: true, closeLabel: 'Close ' + name })}
      addLabel="New record"
      onAdd={() => {
        created.current += 1;
        const key = 'new-' + created.current;
        setRecords([...records, { key, name: 'New record ' + created.current }]);
        setOpen(key);
      }}
      onRemove={key => {
        setRecords(records.filter(record => record.key !== key));
        if (key === open) setOpen('aster');
      }} />
  </GenUXProvider>;
}`,
      },
      {
        id: 'side',
        title: 'Tabs at the side',
        description:
          'placement moves the list to any side of the panel. Side lists take at most two fifths of the width, their names wrap, and Up and Down move between tabs.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXTabs from '../src/react/GenUXTabs';
import '../src/styles/genux-tabs.css';

export default function AccountSettings() {
  return <GenUXProvider appearance="docs">
    <GenUXTabs label="Account settings" placement="start" defaultActiveKey="profile"
      items={[
        { key: 'profile', label: 'Profile and display name', icon: 'user', children: 'Deniz Kaya' },
        { key: 'messages', label: 'Email summary schedule', icon: 'bell', children: 'Weekly' },
        { key: 'team', label: 'People with access', icon: 'users', children: 'You are the only person here.' },
      ]} />
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXTabs composes installed native Ant Design 6.6.6 Tabs. Selection, arrow keys, overflow and panels are native; the wrapper adds names, GenUX icons and the shared look.',
    api: [
      {
        property: 'label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Names the tab list for assistive technology.',
      },
      {
        property: 'items',
        type: 'readonly GenUXTabItem[]',
        defaultValue: 'Required',
        description:
          'Each item has key, label and optional children, icon and disabled. Write key without spaces, because element ids are built from it. icon takes a Phosphor name or a ready element.',
      },
      {
        property: 'activeKey / defaultActiveKey',
        type: 'string / string',
        defaultValue: '— / First item',
        description:
          'activeKey makes the selection controlled. Without it the tabs keep their own selection.',
      },
      {
        property: 'onChange',
        type: '(key: string) => void',
        defaultValue: '—',
        description: 'Called with the new key when another tab opens.',
      },
      {
        property: 'variant',
        type: "'line' | 'card' | 'editable-card'",
        defaultValue: "'line'",
        description:
          'Open row, filled cards, or cards that people can add and close. The selected look is the same in all three.',
      },
      {
        property: 'placement',
        type: "'top' | 'bottom' | 'start' | 'end'",
        defaultValue: "'top'",
        description:
          'Side of the panel that holds the tab list. Start and end follow the reading direction.',
      },
      {
        property: 'item.closable / item.closeLabel',
        type: 'boolean / string',
        defaultValue: 'false / Required when closable',
        description:
          'Adds a close button to one tab of the editable-card variant and names it, for example Close Birch Studio.',
      },
      {
        property: 'onRemove',
        type: '(key: string) => void',
        defaultValue: '—',
        description:
          'Called when someone closes a tab. The page removes the item and picks the next activeKey.',
      },
      {
        property: 'onAdd / addLabel',
        type: '() => void / string',
        defaultValue: '— / Add tab',
        description: 'onAdd shows the add button of the editable-card variant; addLabel names it.',
      },
      {
        property: 'extra',
        type: '{ start?: ReactNode; end?: ReactNode }',
        defaultValue: '—',
        description: 'Content before or after the tab list, such as one icon button.',
      },
    ],
    nativeApi: [
      {
        property: 'type / tabPlacement',
        type: "'line' | 'card' | 'editable-card' / 'top' | 'end' | 'bottom' | 'start'",
        defaultValue: "'line' / 'top'",
        description: 'Native variant and side behind variant and placement.',
      },
      {
        property: 'onEdit / hideAdd / addIcon / removeIcon',
        type: 'function / boolean / ReactNode / ReactNode',
        defaultValue: '— / false / — / —',
        description:
          'Native add and close events. The wrapper splits them into onAdd and onRemove and hides the add button without onAdd.',
      },
      {
        property: 'more',
        type: 'MoreProps',
        defaultValue: "{ trigger: ['hover'] }",
        description:
          'Native list of tabs that do not fit. The wrapper opens it by click and gives it the shared menu look.',
      },
      {
        property: 'animated',
        type: 'boolean | { inkBar: boolean; tabPane: boolean }',
        defaultValue: '{ inkBar: true, tabPane: false }',
        description:
          'Native motion. The wrapper fades the selected tint and the panels in place, and switches at once with reduced motion.',
      },
      {
        property: 'renderTabBar / locale / classNames',
        type: 'function / TabsLocale / object',
        defaultValue: '— / — / —',
        description:
          'Public hooks the wrapper uses to name the list, the add button and each close button, and to style the More list.',
      },
    ],
    accessibility: [
      'Tab reaches the open tab. Arrow keys, Home and End move focus and skip disabled tabs; Enter or Space opens the focused tab.',
      'Every tab controls a named panel. The open tab is marked by text color and tint, and announced as selected.',
      'Delete or Backspace closes a focused closable tab. After a close button is pressed, focus returns to the open tab; after adding, it moves to the new tab.',
      'The More button opens the hidden tabs. Down and Up move through them, Enter opens one and Escape closes the list. Focus then returns to the button.',
      'Keyboard focus uses one start edge, never a ring. Text stays at least 14 CSS px in Outfit.',
    ],
    notes: [
      'A panel mounts when it is first opened and then stays mounted, so drafts survive switching.',
      'Rows follow the shared size profile: 48, 56 and 64 px. Colors, radius and motion come from the central roles.',
      'On touch devices Ant Design replaces the More button with swiping. A thin line shows that more tabs follow.',
      'The page decides what closing means: ask first when a tab holds unsaved work.',
    ],
  },
];
