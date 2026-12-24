import type { ComponentDoc } from './catalog';

/** Anchor entry; GenUXAnchor wraps native Anchor in a named landmark. */
export const anchorComponents: ComponentDoc[] = [
  {
    slug: 'anchor',
    title: 'Anchor',
    summary:
      'Show the sections of a long page as links, mark the one being read and take people straight to the others.',
    antdComponent: 'Anchor',
    category: 'Navigation',
    sourceUrl: 'https://ant.design/components/anchor/',
    whenToUse: [
      'Use it for a long page or document with named sections that people look up instead of reading from start to end.',
      'Choose the vertical list when there is room beside the text. Choose the pinned row on narrow screens or for a few short names.',
      'Use Tabs when only one panel should be visible at a time, and Menu to move between pages.',
    ],
    examples: [
      {
        id: 'page',
        title: 'Sections of a page',
        description:
          'Without a target the links follow the window. A click adds the section to the address, so Back returns to the previous one.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAnchor from '../src/react/GenUXAnchor';
import '../src/styles/genux-anchor.css';

const sections = [
  { key: 'start', href: '#start', title: 'Getting started', children: [
    { key: 'install', href: '#install', title: 'Install' },
  ] },
  { key: 'support', href: '#support', title: 'Support' },
];

export default function PageSections() {
  return <GenUXProvider appearance="docs">
    <GenUXAnchor label="On this page" items={sections} />
    <section id="start"><h2>Getting started</h2><p>What you need before the first day.</p></section>
    <section id="install"><h3>Install</h3><p>Add the package to your project.</p></section>
    <section id="support"><h2>Support</h2><p>Where to ask when something is unclear.</p></section>
  </GenUXProvider>;
}`,
      },
      {
        id: 'row',
        title: 'Pinned row',
        description:
          "affix keeps the links at the top edge while the page scrolls. The row's own height stays free above each section.",
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAnchor from '../src/react/GenUXAnchor';
import '../src/styles/genux-affix.css';
import '../src/styles/genux-anchor.css';

const topics = ['Overview', 'Dimensions', 'Materials', 'Delivery'];

export default function PinnedSections() {
  return <GenUXProvider appearance="docs">
    <GenUXAnchor affix orientation="horizontal" label="Product sections"
      items={topics.map(title => ({ key: title, href: \`#\${title}\`, title }))} />
    {topics.map(title =>
      <section key={title} id={title}><h2>{title}</h2><p>Details for this topic.</p></section>)}
  </GenUXProvider>;
}`,
      },
      {
        id: 'area',
        title: 'Scroll area inside a page',
        description:
          'target names the area that scrolls. history="none" leaves the address alone, and onChange reports the section being read.',
        code: `import { useRef, useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAnchor from '../src/react/GenUXAnchor';
import '../src/styles/genux-anchor.css';

const topics = ['Orders', 'Prices', 'Returns', 'Payment'];

export default function TermsReader() {
  const area = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState('');
  return <GenUXProvider appearance="docs">
    <GenUXAnchor label="Supplier terms" target={() => area.current} targetOffset={16}
      history="none" onChange={setReading}
      items={topics.map(title => ({ key: title, href: \`#terms-\${title}\`, title }))} />
    <div ref={area} role="region" aria-label="Supplier terms text" tabIndex={0}
      style={{ height: 320, overflow: 'auto' }}>
      {topics.map(title => <section key={title} id={\`terms-\${title}\`}>
        <h3>{title}</h3><p>The rules both sides agreed on.</p>
      </section>)}
    </div>
    <p>{reading ? \`Reading \${reading.replace('#terms-', '')}\` : 'At the beginning'}</p>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXAnchor wraps the installed native Anchor 6.6.6. Native code finds the current section and scrolls to it; GenUX adds the named landmark, aria-current, focus, reduced motion and correct measuring inside scaled or nested scroll areas.',
    api: [
      {
        property: 'label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Unique name of the navigation landmark.',
      },
      {
        property: 'items',
        type: 'readonly GenUXAnchorItem[]',
        defaultValue: 'Required',
        description:
          'Links as { key, href, title, children? }. href is usually "#section-id"; an address outside this page opens as an ordinary link.',
      },
      {
        property: 'orientation',
        type: "'vertical' | 'horizontal'",
        defaultValue: "'vertical'",
        description: 'A list with nested levels, or one row with the first level only.',
      },
      {
        property: 'target',
        type: '() => Window | HTMLElement | null',
        defaultValue: '() => window',
        description:
          'Returns the scroll area that holds the sections. It is read when needed, so a ref can be passed directly.',
      },
      {
        property: 'targetOffset',
        type: 'number',
        defaultValue: 'offsetTop, plus the height of a pinned row',
        description: 'Space in CSS px kept free above a section after a jump.',
      },
      {
        property: 'affix',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Pins the links with GenUXAffix. Load genux-affix.css as well.',
      },
      {
        property: 'offsetTop',
        type: 'number',
        defaultValue: '0',
        description: 'Distance in CSS px from the top edge at which pinned links stop.',
      },
      {
        property: 'history',
        type: "'push' | 'replace' | 'none'",
        defaultValue: "'push'",
        description:
          'What a click does to the address: add an entry, replace the current one or leave it alone. Choosing the section already in the address adds nothing.',
      },
      {
        property: 'onChange',
        type: '(href: string) => void',
        defaultValue: 'undefined',
        description:
          'Called when another section becomes current. The value is empty above the first section.',
      },
    ],
    nativeApi: [
      {
        property: 'Anchor.items',
        type: 'AnchorItem[]',
        defaultValue: '—',
        description: 'Receives the same keys, addresses and titles.',
      },
      {
        property: 'Anchor.getContainer',
        type: '() => HTMLElement | Window',
        defaultValue: '() => window',
        description:
          'Receives the target measured in one unit, so jumps stay exact in a scaled area.',
      },
      {
        property: 'Anchor.getCurrentAnchor',
        type: '(activeLink: string) => string',
        defaultValue: '—',
        description: 'Keeps the chosen or last section current at the end of the scroll area.',
      },
      {
        property: 'Anchor.onClick',
        type: '(event, link) => void',
        defaultValue: '—',
        description:
          'Moves focus to the section and stops the address change for history="none" or a repeated address.',
      },
      {
        property: 'Anchor.replace',
        type: 'boolean',
        defaultValue: 'false',
        description: 'On when history is "replace".',
      },
      {
        property: 'Anchor.affix',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Always false: GenUXAffix pins the links instead.',
      },
      {
        property: 'Anchor.direction',
        type: "'vertical' | 'horizontal'",
        defaultValue: "'vertical'",
        description:
          'Always vertical: CSS lays out the row, so the page around a scroll area never moves.',
      },
    ],
    accessibility: [
      'label names the navigation landmark. Give each Anchor on a page its own name.',
      'The current link carries aria-current="location" and shows a tint and an edge, so it does not depend on text color alone.',
      'Choosing a link moves focus to its section, as native page links do. The next Tab continues from there.',
      'Links keep their real address, so they can be copied or opened in a new tab.',
      'A scroll area without focusable content needs tabIndex={0}, a role and a name so keyboard users can scroll it.',
    ],
    notes: [
      'Each href needs a section with the same id, and ids must be unique on the page.',
      'A row shows the first level of links only. It scrolls sideways to keep the current link in view.',
      'At the end of the scroll area the last section becomes current, even when it is too short to reach the top edge.',
      'Back and Forward are scrolled by the browser itself. With a pinned row, give the page scroll-padding-top of the same height, so a section does not stop under the row.',
      'Links scroll smoothly to their section. With reduced motion the section is shown at once.',
      'Set history="none" when the page already uses its address for something else, such as tabs.',
    ],
  },
];
