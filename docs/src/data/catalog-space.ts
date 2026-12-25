import type { ComponentDoc } from './catalog';

/** Space entry; GenUXSpace, GenUXSpaceCompact and GenUXSpaceAddon wrap the native Space family. */
export const spaceComponents: ComponentDoc[] = [
  {
    slug: 'space',
    title: 'Space',
    summary:
      'An even gap between a few finished parts, or no gap at all when buttons and fields read as one control.',
    antdComponent: 'Space · Space.Compact · Space.Addon',
    category: 'Layout',
    sourceUrl: 'https://ant.design/components/space/',
    whenToUse: [
      'Use Space for a short set of finished parts in one line: buttons, labels, facts or links. Each part keeps its own size.',
      'Use Compact when the parts read as one control: a main action with a second one, steps up and down, or a field with its button or unit.',
      'Use Flex when a part has to grow or the container must be a list or a form, and Grid for page columns that change with the screen size.',
    ],
    examples: [
      {
        id: 'actions',
        title: 'A set of actions',
        description:
          'gap takes a name from the shared spacing scale. The set continues on a new line when the place is narrow, with the same gap between the lines.',
        code: `import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSpace from '../src/react/GenUXSpace';
import '../src/styles/genux-space.css';

export default function LetterActions() {
  return <GenUXProvider appearance="docs">
    <GenUXSpace gap="sm">
      <GenUXButton text="Save" />
      <GenUXButton text="Plan for Monday" fill="outline" />
      <GenUXButton text="Start again" fill="text" />
    </GenUXSpace>
  </GenUXProvider>;
}`,
      },
      {
        id: 'separator',
        title: 'Facts with a separator',
        description:
          'separator draws a line of one text line height. A string such as "·" is shown as written. Both are hidden from screen readers.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXSpace from '../src/react/GenUXSpace';
import '../src/styles/genux-space.css';

export default function InvoiceFacts() {
  return <GenUXProvider appearance="docs">
    <GenUXSpace gap="md" rowGap="xs" separator>
      <span>Birch Studio</span>
      <span>Due 14 June</span>
      <span>EUR 1,240.00</span>
    </GenUXSpace>
  </GenUXProvider>;
}`,
      },
      {
        id: 'joined-actions',
        title: 'Joined actions',
        description:
          'Compact joins the buttons and takes one label for the group. An icon-only button still needs its own aria-label.',
        code: `import GenUXButton from '../src/react/GenUXButton';
import GenUXIconButton from '../src/react/GenUXIconButton';
import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXSpaceCompact } from '../src/react/GenUXSpace';
import '../src/styles/genux-space.css';

export default function SaveOptions() {
  return <GenUXProvider appearance="docs">
    <GenUXSpaceCompact label="Save options">
      <GenUXButton text="Save" />
      <GenUXIconButton icon="plus" aria-label="Save and add another" />
    </GenUXSpaceCompact>
  </GenUXProvider>;
}`,
      },
      {
        id: 'joined-field',
        title: 'A field with a fixed text',
        description:
          'block takes the full width and the field fills what the addon leaves. aria-describedby connects the fixed text to the field.',
        code: `import GenUXInput from '../src/react/GenUXInput';
import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXSpaceAddon, GenUXSpaceCompact } from '../src/react/GenUXSpace';
import '../src/styles/genux-space.css';

export default function SiteAddress() {
  return <GenUXProvider appearance="docs">
    <label htmlFor="site-address">Site address</label>
    <GenUXSpaceCompact label="Site address" block>
      <GenUXInput id="site-address" defaultValue="studio" aria-describedby="site-domain" />
      <GenUXSpaceAddon id="site-domain">.example.com</GenUXSpaceAddon>
    </GenUXSpaceCompact>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXSpace, GenUXSpaceCompact and GenUXSpaceAddon render the installed Ant Design 6.6.6 Space, Space.Compact and Space.Addon. Other HTML, data and aria attributes are passed to the element.',
    api: [
      {
        property: 'GenUXSpace gap',
        type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'section' | number",
        defaultValue: "'sm'",
        description:
          'Space between the parts: 0, 8, 12, 16, 24, 32 or 56 px from the spacing tokens, or a number of CSS px.',
      },
      {
        property: 'GenUXSpace rowGap',
        type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'section' | number",
        defaultValue: 'gap',
        description: 'A different space between lines that wrap or stack.',
      },
      {
        property: 'GenUXSpace orientation / wrap',
        type: "'horizontal' | 'vertical' / boolean",
        defaultValue: "'horizontal' / true",
        description: 'Direction of the set, and whether a horizontal set may use a new line.',
      },
      {
        property: 'GenUXSpace align',
        type: "'start' | 'center' | 'end' | 'baseline'",
        defaultValue: "'center' when horizontal",
        description: 'Position of the parts across the line.',
      },
      {
        property: 'GenUXSpace separator',
        type: 'boolean | ReactNode',
        defaultValue: 'false',
        description:
          'true draws a line; a string or a node is shown between the parts. Always decorative.',
      },
      {
        property: 'GenUXSpaceCompact label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Name of the joined group for assistive technology.',
      },
      {
        property: 'GenUXSpaceCompact orientation / block',
        type: "'horizontal' | 'vertical' / boolean",
        defaultValue: "'horizontal' / false",
        description: 'Joins the parts side by side or stacked; block takes the full width.',
      },
      {
        property: 'GenUXSpaceAddon children',
        type: 'ReactNode',
        defaultValue: 'Required',
        description:
          'A short fixed text or an icon next to the field: a unit, a currency, a domain.',
      },
      {
        property: 'GenUXSpaceAddon status / disabled',
        type: "'error' | 'warning' / boolean",
        defaultValue: '— / false',
        description: 'Give it the same value as the field beside it.',
      },
    ],
    nativeApi: [
      {
        property: 'Space.size',
        type: 'SpaceSize | [SpaceSize, SpaceSize]',
        defaultValue: "'small'",
        description: 'Set to 0; the gap comes from gap and rowGap as CSS lengths.',
      },
      {
        property: 'Space.orientation / Space.align',
        type: "'horizontal' | 'vertical' / 'start' | 'end' | 'center' | 'baseline'",
        defaultValue: "'horizontal' / —",
        description: 'Passed through unchanged.',
      },
      {
        property: 'Space.wrap',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Passed through; wrap is on in GenUXSpace.',
      },
      {
        property: 'Space.separator',
        type: 'ReactNode',
        defaultValue: '—',
        description: 'Receives the line or the given node inside an element with aria-hidden.',
      },
      {
        property: 'Space.Compact.orientation / Space.Compact.block',
        type: "'horizontal' | 'vertical' / boolean",
        defaultValue: "'horizontal' / false",
        description: 'Passed through unchanged.',
      },
      {
        property: 'Space.Addon.variant',
        type: "'outlined' | 'borderless' | 'filled' | 'underlined'",
        defaultValue: "'outlined'",
        description: 'Always filled, so the addon sits on the quiet GenUX surface.',
      },
      {
        property: 'Space.Addon.status / Space.Addon.disabled',
        type: "'' | 'error' | 'warning' / boolean",
        defaultValue: '— / false',
        description: 'Passed through unchanged.',
      },
    ],
    accessibility: [
      'Space adds no meaning of its own, and separators are hidden from screen readers. Do not put information only in a separator.',
      'Compact is one group with the name from label. Each button and field inside keeps its own name and its own Tab stop.',
      'An addon is only text. Give it an id and name that id in aria-describedby of the field, so the unit or domain is read with it.',
    ],
    notes: [
      'gap and rowGap use the same names as Flex and Grid, from genuxGap() in GenUXFlex.',
      'When a set continues on a new line, a separator can end one line or start the next. Leave it out where the parts wrap often.',
      'Every part of Compact is a direct child; a Fragment counts as one part. GenUX buttons, icon buttons, fields and addons are the supported parts.',
      'Joined parts take their height from the component size: 48, 56 or 64 px. An addon always matches the field beside it.',
      'Hover, press and keyboard focus stay with the single button or field. Solid buttons show one pixel of the page between them.',
      'Uses the installed Ant Design 6.6.6 Space; no package was added.',
    ],
  },
];
