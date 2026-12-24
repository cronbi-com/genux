import type { ComponentDoc } from './catalog';

/** Think entry; GenUXThink wraps the native Ant Design X component. */
export const thinkComponents: ComponentDoc[] = [
  {
    slug: 'think',
    title: 'Think',
    summary:
      'A line above an answer that opens the steps behind it and shows when work is still going on.',
    antdComponent: 'X Think',
    category: 'AI conversation',
    sourceUrl: 'https://x.ant.design/components/think/',
    whenToUse: [
      'Use Think when an answer was prepared in steps that a person may want to check.',
      'Keep it closed when the answer is ready, and open it while the work goes on only when the steps help the person waiting.',
      'Use Steps for a process a person works through, and Progress when the remaining part can be measured.',
    ],
    examples: [
      {
        id: 'finished',
        title: 'Finished steps',
        description:
          'The title says in words what was done. The steps stay closed until someone opens them.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXThink from '../src/react/GenUXThink';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-think.css';

export default function FinishedSteps() {
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXThink title="Checked the orders in three steps">
        <p>Read the open orders and compared each delivery date with today.</p>
      </GenUXThink>
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
      {
        id: 'working',
        title: 'Work in progress',
        description:
          'loading turns the icon and marks the steps as busy. expanded and onExpandedChange let the page close the steps at the end.',
        code: `import { useState } from 'react';
import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXThink from '../src/react/GenUXThink';
import GenUXXProvider from '../src/react/GenUXXProvider';
import '../src/styles/genux-think.css';

export default function WorkInProgress() {
  const [working, setWorking] = useState(true);
  const [open, setOpen] = useState(true);
  return <GenUXProvider appearance="docs">
    <GenUXXProvider>
      <GenUXThink
        title={working ? 'Checking the orders' : 'Checked the orders'}
        loading={working}
        expanded={open}
        onExpandedChange={setOpen}
      >
        <p>Read the list of open orders.</p>
      </GenUXThink>
      <GenUXButton text="Finish" onClick={() => { setWorking(false); setOpen(false); }} />
    </GenUXXProvider>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXThink renders the installed Ant Design X 2.9.0 Think. The title row holds one GenUX text button that opens and closes the steps.',
    api: [
      {
        property: 'title',
        type: 'string',
        defaultValue: 'Required',
        description: 'What happens or what was done; also the name of the button.',
      },
      {
        property: 'children',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'The steps. They are removed from the page while closed.',
      },
      {
        property: 'loading',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Turns the icon and marks the steps as busy.',
      },
      {
        property: 'icon',
        type: 'GenUXIconName',
        defaultValue: "'brain'",
        description: 'Icon when no work is going on.',
      },
      {
        property: 'expanded / defaultExpanded',
        type: 'boolean',
        defaultValue: '— / false',
        description: 'Open state from the page, or only the first state.',
      },
      {
        property: 'onExpandedChange',
        type: '(expanded: boolean) => void',
        defaultValue: '—',
        description: 'Runs once when a person opens or closes the steps.',
      },
    ],
    nativeApi: [
      {
        property: 'Think.title',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'Receives the GenUX button. The native title row reacts to a pointer only.',
      },
      {
        property: 'Think.loading',
        type: 'boolean | ReactNode',
        defaultValue: 'false',
        description: 'Receives the GenUX loading icon.',
      },
      {
        property: 'Think.expanded / Think.onExpand',
        type: 'boolean / (expand: boolean) => void',
        defaultValue: '—',
        description: 'Always set from the open state of GenUXThink.',
      },
      {
        property: 'Think.defaultExpanded',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Closed by default in GenUXThink, so the answer comes first.',
      },
      {
        property: 'Think.blink',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Not offered; the turning icon already shows that work goes on.',
      },
      {
        property: 'Think.destroyOnHidden',
        type: 'boolean',
        defaultValue: 'true',
        description: 'The native default stays: closed steps are not in the page.',
      },
    ],
    accessibility: [
      'The toggle is a real button with its open state. Tab reaches it, Enter and Space open and close it, and focus stays on it.',
      'The turning icon is decorative. Change the title too, for example from "Checking the orders" to "Checked the orders".',
      'A changed title is not read aloud by itself. When the change matters, add one short status line beside it.',
    ],
    notes: [
      'Show only steps that really took place. Do not write invented reasoning to fill the time.',
      'The page decides when to close the steps. Do not close them while a person is reading.',
      'Opening and closing use the shared motion time. With reduced motion the steps appear at once.',
      'Import it from genux/genux. The base genux entry never loads Ant Design X.',
    ],
  },
];
