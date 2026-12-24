import type { ComponentDoc } from './catalog';

/** Grid entry; GenUXRow and GenUXCol wrap native Row and Col. */
export const gridComponents: ComponentDoc[] = [
  {
    slug: 'grid',
    title: 'Grid',
    summary:
      'Rows of 24 parts for page columns that change with the screen size, with the shared GenUX gaps.',
    antdComponent: 'Row · Col',
    category: 'Layout',
    sourceUrl: 'https://ant.design/components/grid/',
    whenToUse: [
      'Use Grid for page columns that must line up and change with the screen size: main and side, a set of figures, or the fields of a form.',
      'Use Flex instead when the content decides the widths, or when the block must fit a narrow panel on a wide screen.',
      'Use Space for a short set of finished parts such as buttons or labels.',
    ],
    examples: [
      {
        id: 'main-side',
        title: 'Main and side columns',
        description:
          'span counts parts of 24. An object sets a span per breakpoint; a breakpoint that is left out keeps the smaller one.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXCol, GenUXRow } from '../src/react/GenUXGrid';
import '../src/styles/genux-grid.css';

export default function OrderPage() {
  return <GenUXProvider appearance="docs">
    <GenUXRow gap="md">
      <GenUXCol span={{ xs: 24, md: 16 }}>Order lines</GenUXCol>
      <GenUXCol span={{ xs: 24, md: 8 }}>Summary</GenUXCol>
    </GenUXRow>
  </GenUXProvider>;
}`,
      },
      {
        id: 'figures',
        title: 'Columns per screen size',
        description:
          'One, two and then four columns. gap also takes a value per breakpoint, and rowGap can differ from it.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXCol, GenUXRow } from '../src/react/GenUXGrid';
import '../src/styles/genux-grid.css';

export default function OrderFigures() {
  const figures = ['Open orders', 'Leaving today', 'Waiting for stock', 'Sent this month'];
  return <GenUXProvider appearance="docs">
    <GenUXRow gap={{ xs: 'sm', lg: 'md' }} role="list" aria-label="Orders today">
      {figures.map(name => (
        <GenUXCol key={name} span={{ xs: 24, sm: 12, lg: 6 }} role="listitem">{name}</GenUXCol>
      ))}
    </GenUXRow>
  </GenUXProvider>;
}`,
      },
      {
        id: 'fixed-offset',
        title: 'Fixed side and offset',
        description:
          'flex replaces span when a column needs a fixed or a free width. offset leaves empty parts before a column.',
        code: `import GenUXProvider from '../src/react/GenUXProvider';
import { GenUXCol, GenUXRow } from '../src/react/GenUXGrid';
import '../src/styles/genux-grid.css';

export default function FilteredTasks() {
  return <GenUXProvider appearance="docs">
    <GenUXRow gap="lg">
      <GenUXCol flex={{ xs: '100%', md: '240px' }}>Filter</GenUXCol>
      <GenUXCol flex={{ xs: '100%', md: '1 1 0' }}>Tasks</GenUXCol>
    </GenUXRow>
    <GenUXRow>
      <GenUXCol span={{ xs: 24, lg: 16 }} offset={{ lg: 4 }}>Centered reading column</GenUXCol>
    </GenUXRow>
  </GenUXProvider>;
}`,
      },
    ],
    apiDescription:
      'GenUXRow and GenUXCol render the installed Ant Design 6.6.6 Row and Col. Every "per breakpoint" value is one value or an object with xs, sm, md, lg, xl, xxl or xxxl. Other HTML, data and aria attributes are passed to the element.',
    api: [
      {
        property: 'GenUXRow gap',
        type: 'GenUXGap | Partial<Record<GenUXBreakpoint, GenUXGap>>',
        defaultValue: "'none'",
        description:
          'Space between columns and between lines: none, xs, sm, md, lg, xl, section or a number of CSS px.',
      },
      {
        property: 'GenUXRow rowGap',
        type: 'GenUXGap | Partial<Record<GenUXBreakpoint, GenUXGap>>',
        defaultValue: 'gap',
        description: 'A different space between the lines of a wrapped row.',
      },
      {
        property: 'GenUXRow align / justify',
        type: "'top' | 'middle' | 'bottom' | 'stretch' / 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly'",
        defaultValue: "— / 'start'",
        description:
          'Column position in the line. Without align, columns in one line share the same height.',
      },
      {
        property: 'GenUXRow wrap',
        type: 'boolean',
        defaultValue: 'true',
        description: 'false keeps every column on one line.',
      },
      {
        property: 'GenUXCol span',
        type: 'number | Partial<Record<GenUXBreakpoint, number>>',
        defaultValue: '—',
        description: 'Width in parts of 24. 0 hides the column.',
      },
      {
        property: 'GenUXCol flex',
        type: 'number | string | Partial<Record<GenUXBreakpoint, number | string>>',
        defaultValue: '—',
        description:
          "Instead of span: 'auto', 'none', a growth number, a size such as '240px' or a full CSS flex value.",
      },
      {
        property: 'GenUXCol offset',
        type: 'number | Partial<Record<GenUXBreakpoint, number>>',
        defaultValue: '0',
        description: 'Empty parts of 24 before the column.',
      },
      {
        property: 'GenUXCol order / push / pull',
        type: 'number | Partial<Record<GenUXBreakpoint, number>>',
        defaultValue: '0 / 0 / 0',
        description: 'Change only where a column is painted, not its place in the reading order.',
      },
    ],
    nativeApi: [
      {
        property: 'Row.gutter',
        type: '[Gutter, Gutter]',
        defaultValue: '0',
        description: 'Receives gap and rowGap as CSS lengths.',
      },
      {
        property: 'Row.align / Row.justify / Row.wrap',
        type: "'top' | 'middle' | 'bottom' | 'stretch' / flex justification / boolean",
        defaultValue: '— / — / true',
        description: 'Passed through unchanged.',
      },
      {
        property: 'Col.span / Col.offset / Col.order / Col.push / Col.pull / Col.flex',
        type: 'number | string',
        defaultValue: '—',
        description: 'Used when a measure has one value for every screen.',
      },
      {
        property: 'Col.xs / Col.sm / Col.md / Col.lg / Col.xl / Col.xxl / Col.xxxl',
        type: 'number | string | ColSize',
        defaultValue: '—',
        description:
          'Built from the values per breakpoint. xs always applies; the others start at 600, 768, 960, 1280, 1600 and 1920 px.',
      },
    ],
    accessibility: [
      'Grid adds no meaning of its own. Give a set of similar items role="list" and role="listitem", or put headings in the columns.',
      'Reading and Tab order are the order in the code. Do not use order, push or pull to move fields, links or buttons.',
      'Every column can take the full width on a phone, so text stays readable at 320 CSS px and at 200% zoom.',
    ],
    notes: [
      'Breakpoints read the browser window, not the parent. The device frames on this page resolve the same values for their own screen.',
      'Half of the gap is added on each side of a column and taken back on the outer edges of the row, so the outer edges line up with other content. Keep at least half the gap free around a row at the screen edge.',
      'Spans are plain CSS and need no script. A gap per breakpoint is applied when the page becomes interactive.',
      'Uses the installed Ant Design 6.6.6 Row and Col; no package was added.',
    ],
  },
];
