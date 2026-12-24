import type { ComponentDoc } from './catalog';

/** Affix entry; GenUXAffix wraps native Affix and measures it in the fixed space it renders in. */
export const affixComponents: ComponentDoc[] = [
  {
    slug: 'affix',
    title: 'Affix',
    summary:
      'Keep one toolbar, save bar or summary in view while a long area scrolls. It stops at the chosen edge and returns to its own place.',
    antdComponent: 'Affix',
    category: 'Navigation',
    sourceUrl: 'https://ant.design/components/affix/',
    whenToUse: [
      'Use it when people need the same action or figure from any point of a long page, form or list.',
      'Pin one short element per edge. A tall pinned area leaves too little room to read, most of all on a phone.',
      'Use Fab for a floating action that belongs to the whole screen and not to one area.',
    ],
    examples: [
      {
        id: 'toolbar',
        title: 'Pinned toolbar',
        description:
          'The scroll area is the target. Its frame uses contain: paint, so the pinned toolbar is clipped with the area, and scroll-padding keeps focused content below it.',
        code: `import { useRef, useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAffix from '../src/react/GenUXAffix';
import GenUXButton from '../src/react/GenUXButton';
import '../src/styles/genux-affix.css';

export default function PinnedToolbar() {
  const area = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  return <GenUXProvider appearance="docs">
    <div style={{ contain: 'paint' }}>
      <div ref={area} role="region" aria-label="Project brief" tabIndex={0}
        style={{ height: 320, overflow: 'auto', scrollPaddingBlockStart: 80 }}>
        <p>Read the brief before you approve it.</p>
        <GenUXAffix target={() => area.current} offsetTop={0} onChange={setPinned}>
          <GenUXButton text="Approve" />
        </GenUXAffix>
        {['Goal', 'Audience', 'Scope', 'Timeline', 'Budget'].map(topic =>
          <section key={topic}><h3>{topic}</h3><p>Notes for this topic.</p></section>)}
      </div>
    </div>
    <p>{pinned ? 'Pinned to the top edge' : 'In its place in the text'}</p>
  </GenUXProvider>;
}`,
      },
      {
        id: 'bottom',
        title: 'Save bar at the bottom edge',
        description:
          'offsetBottom keeps the action at the lower edge until its own place scrolls into view. Without a target it follows the window.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAffix from '../src/react/GenUXAffix';
import GenUXButton from '../src/react/GenUXButton';
import GenUXInput from '../src/react/GenUXInput';
import '../src/styles/genux-affix.css';

export default function SaveBar() {
  return <GenUXProvider appearance="docs">
    <form onSubmit={event => event.preventDefault()}>
      {['Name', 'Client', 'Contact', 'Address'].map(name =>
        <p key={name}><label>{name}<GenUXInput name={name} /></label></p>)}
      <GenUXAffix offsetBottom={0}>
        <GenUXButton text="Save" htmlType="submit" />
      </GenUXAffix>
    </form>
  </GenUXProvider>;
}`,
      },
      {
        id: 'plain',
        title: 'Content with its own surface',
        description:
          'surface={false} paints nothing behind the content and lets the pointer reach whatever lies beside it.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAffix from '../src/react/GenUXAffix';
import GenUXButton from '../src/react/GenUXButton';
import '../src/styles/genux-affix.css';

export default function PinnedAction() {
  return <GenUXProvider appearance="docs">
    <GenUXAffix offsetTop={16} surface={false}>
      <GenUXButton text="Send for approval" />
    </GenUXAffix>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXAffix wraps the installed native Affix 6.6.6. Native code decides when content is pinned and holds its place; GenUX adds the surface and measures correctly inside scaled or nested scroll areas.',
    api: [
      {
        property: 'children',
        type: 'ReactNode',
        defaultValue: 'Required',
        description:
          'The content to pin. It stays the same element, so its state and focus remain.',
      },
      {
        property: 'offsetTop',
        type: 'number',
        defaultValue: '0 when no offset is given',
        description:
          'Distance in CSS px from the top edge of the target at which content is pinned.',
      },
      {
        property: 'offsetBottom',
        type: 'number',
        defaultValue: 'undefined',
        description:
          'Distance in CSS px from the bottom edge of the target. offsetTop wins while both apply.',
      },
      {
        property: 'target',
        type: '() => Window | HTMLElement | null',
        defaultValue: '() => window',
        description:
          'Returns the scroll area to follow. It is read when needed, so a ref can be passed directly.',
      },
      {
        property: 'onChange',
        type: '(affixed: boolean) => void',
        defaultValue: 'undefined',
        description: 'Called once each time the content is pinned or returns to its place.',
      },
      {
        property: 'surface',
        type: 'boolean',
        defaultValue: 'true',
        description:
          'Paints an opaque panel, one hairline and the soft shadow while pinned. Turn it off for content that has its own surface.',
      },
    ],
    nativeApi: [
      {
        property: 'Affix.offsetTop / Affix.offsetBottom',
        type: 'number / number',
        defaultValue: '0 / —',
        description: 'Native trigger distances, passed through unchanged.',
      },
      {
        property: 'Affix.target',
        type: '() => Window | HTMLElement | null',
        defaultValue: '() => window',
        description:
          'Receives the target measured in the space where fixed content is really placed.',
      },
      {
        property: 'Affix.onChange',
        type: '(affixed?: boolean) => void',
        defaultValue: '—',
        description: 'Native change event behind onChange and the painted state.',
      },
      {
        property: 'AffixRef.updatePosition',
        type: '() => void',
        defaultValue: '—',
        description: 'Called when the target or its surrounding space changes size on its own.',
      },
    ],
    accessibility: [
      'Pinned content keeps its place in the reading and Tab order. It is moved visually, never copied.',
      'Pinned content can cover a focused control. Give the scroll area scroll-padding of at least the pinned height, as the examples do.',
      'A scroll area without focusable content needs tabIndex={0}, a role and a name so keyboard users can scroll it.',
      'Being pinned is not announced, because the content does not change. Announce the result of its actions instead.',
    ],
    notes: [
      'The place in the text keeps its height while content is pinned, so nothing below jumps.',
      'For a scroll area inside a page, add contain: paint to its frame. Pinned content then clips and moves with that area.',
      'Pinned content stays below dialogs, menus and other overlays.',
      'Only the surface color and shadow ease, in both directions. Reduced motion makes the change instant.',
    ],
  },
];
