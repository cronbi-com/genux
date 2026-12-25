// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Grid';
export const description =
  'Rows of 24 parts for page columns that change with the screen size, with the shared GenUX gaps.';

export default function Grid({ part }: TemplateProps) {
  if (part === 'introduction')
    return (
      <>
        <h1 data-i18n={title}>{title}</h1>
        <p className="lead" data-i18n={description}>
          {description}
        </p>
      </>
    );
  if (part === 'usage')
    return (
      <DocumentationList
        items={[
          'Use Grid for page columns that must line up and change with the screen size: main and side, a set of figures, or the fields of a form.',
          'Use Flex instead when the content decides the widths, or when the block must fit a narrow panel on a wide screen.',
          'Use Space for a short set of finished parts such as buttons or labels.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Grid adds no meaning of its own. Give a set of similar items role="list" and role="listitem", or put headings in the columns.',
          'Reading and Tab order are the order in the code. Do not use order, push or pull to move fields, links or buttons.',
          'Every column can take the full width on a phone, so text stays readable at 320 CSS px and at 200% zoom.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'Breakpoints read the browser window, not the parent. The device frames on this page resolve the same values for their own screen.',
          'Half of the gap is added on each side of a column and taken back on the outer edges of the row, so the outer edges line up with other content. Keep at least half the gap free around a row at the screen edge.',
          'Spans are plain CSS and need no script. A gap per breakpoint is applied when the page becomes interactive.',
          'Uses the installed Ant Design 6.6.6 Row and Col; no package was added.',
        ]}
      />
    );
  return null;
}
