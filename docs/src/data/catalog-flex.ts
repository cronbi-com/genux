import type { ComponentDoc } from './catalog';

/** Flex entry; GenUXFlex wraps native Flex and owns the shared gap names. */
export const flexComponents: ComponentDoc[] = [
  {
    slug: 'flex',
    title: 'Flex',
    summary:
      'One container that sets the direction, gap, alignment and growth of its children, without extra wrappers.',
    antdComponent: 'Flex',
    category: 'Layout',
    sourceUrl: 'https://ant.design/components/flex/',
    whenToUse: [
      'Use Flex when one container decides how its children line up and which of them grows: a toolbar, a list row, a card or a form.',
      'Use Grid instead for page columns that change with the screen size, and Space for a short set of finished parts such as buttons or labels.',
      'Let children wrap from a minimum width when the same block must fit a page, a panel and a phone.',
    ],
    examples: [
      {
        id: 'direction',
        title: 'Direction, gap and alignment',
        description:
          'orientation, justify and align set the arrangement; gap takes a name from the shared spacing scale. as="ul" renders a real list.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import '../src/styles/genux-flex.css';

export default function ProjectStages() {
  return <GenUXProvider appearance="docs">
    <GenUXFlex as="ul" gap="md" justify="space-between" align="center" wrap
      aria-label="Project stages">
      <li>Research</li>
      <li>Design</li>
      <li>Release</li>
    </GenUXFlex>
  </GenUXProvider>;
}`,
      },
      {
        id: 'grow',
        title: 'One part grows',
        description:
          'flex="1 1 0" gives the free space to the text. The avatar and the action keep their own size, and a long name wraps instead of pushing them out.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXAvatar from '../src/react/GenUXAvatar';
import GenUXButton from '../src/react/GenUXButton';
import GenUXFlex from '../src/react/GenUXFlex';
import '../src/styles/genux-avatar.css';
import '../src/styles/genux-flex.css';

export default function PersonRow() {
  return <GenUXProvider appearance="docs">
    <GenUXFlex align="center" gap="md">
      <GenUXAvatar name="Deniz Kaya" decorative />
      <GenUXFlex orientation="vertical" flex="1 1 0">
        <span>Deniz Kaya</span>
        <span>Product designer</span>
      </GenUXFlex>
      <GenUXButton text="Message" fill="outline" />
    </GenUXFlex>
  </GenUXProvider>;
}`,
      },
      {
        id: 'wrap',
        title: 'Cards that wrap',
        description:
          'Each card asks for 220 px and shares what is left. The container decides how many fit; no breakpoint is needed. rowGap can differ from gap.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import '../src/styles/genux-flex.css';

export default function ProjectCards() {
  const projects = ['Customer portal', 'Product catalog', 'Team handbook'];
  return <GenUXProvider appearance="docs">
    <GenUXFlex as="ul" wrap gap="md" rowGap="lg" aria-label="Projects">
      {projects.map(name => (
        <li key={name} style={{ flex: '1 1 220px' }}>{name}</li>
      ))}
    </GenUXFlex>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXFlex renders the installed Ant Design 6.6.6 Flex. Other HTML, data and aria attributes are passed to the element.',
    api: [
      {
        property: 'as',
        type: "'div' | 'section' | 'article' | 'ul' | 'ol' | 'dl' | 'form' | 'fieldset' | 'header' | 'footer'",
        defaultValue: "'div'",
        description: 'The element that is rendered. Lists lose their bullets and keep their role.',
      },
      {
        property: 'orientation',
        type: "'horizontal' | 'vertical'",
        defaultValue: "'horizontal'",
        description: 'Horizontal follows the reading direction; vertical stacks the children.',
      },
      {
        property: 'gap',
        type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'section' | number",
        defaultValue: "'none'",
        description:
          'Space between the children: 0, 8, 12, 16, 24, 32 or 56 px from the spacing tokens, or a number of CSS px.',
      },
      {
        property: 'rowGap',
        type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'section' | number",
        defaultValue: 'gap',
        description: 'A different space between lines that wrap or stack.',
      },
      {
        property: 'wrap',
        type: "boolean | CSSProperties['flexWrap']",
        defaultValue: 'false',
        description: 'true continues on a new line instead of overflowing.',
      },
      {
        property: 'justify',
        type: "CSSProperties['justifyContent']",
        defaultValue: 'Browser default',
        description: 'Position of the children along the line.',
      },
      {
        property: 'align',
        type: "CSSProperties['alignItems']",
        defaultValue: 'Browser default',
        description: 'Position of the children across the line.',
      },
      {
        property: 'flex',
        type: "CSSProperties['flex']",
        defaultValue: '—',
        description: 'How this container itself grows and shrinks inside another flex container.',
      },
    ],
    nativeApi: [
      {
        property: 'Flex.component',
        type: 'CustomComponent | string',
        defaultValue: "'div'",
        description: 'Set from as.',
      },
      {
        property: 'Flex.orientation / Flex.wrap / Flex.justify / Flex.align / Flex.flex',
        type: "'horizontal' | 'vertical' / boolean | CSSProperties['flexWrap'] / CSSProperties['justifyContent'] / CSSProperties['alignItems'] / CSSProperties['flex']",
        defaultValue: "'horizontal' / — / — / — / —",
        description: 'Passed through unchanged.',
      },
      {
        property: 'Flex.gap',
        type: "'small' | 'medium' | 'large' | CSSProperties['gap']",
        defaultValue: '—',
        description: 'Receives the CSS length of the chosen GenUX gap name.',
      },
    ],
    accessibility: [
      'Flex adds no meaning of its own. Choose the element with as, so a list stays a list and a form stays a form.',
      'A ul or ol states role="list", because Safari drops the list role when the bullets are hidden. Name it with aria-label or a heading.',
      'Reading and Tab order are the order in the code. Alignment and wrapping never change it.',
    ],
    notes: [
      'genuxGap() and the gap names are exported from GenUXFlex and shared by Grid and Space, so the same name is the same distance everywhere.',
      'Flex has no color, border or motion of its own. The component size changes the controls inside it, not the gap.',
      'A child that holds long text needs min-width: 0 to shrink; a nested GenUXFlex already has it.',
      'Uses the installed Ant Design 6.6.6 Flex; no package was added.',
    ],
  },
];
