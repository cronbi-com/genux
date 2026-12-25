// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Flex';
export const description =
  'One container that sets the direction, gap, alignment and growth of its children, without extra wrappers.';

export default function Flex({ part }: TemplateProps) {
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
          'Use Flex when one container decides how its children line up and which of them grows: a toolbar, a list row, a card or a form.',
          'Use Grid instead for page columns that change with the screen size, and Space for a short set of finished parts such as buttons or labels.',
          'Let children wrap from a minimum width when the same block must fit a page, a panel and a phone.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Flex adds no meaning of its own. Choose the element with as, so a list stays a list and a form stays a form.',
          'A ul or ol states role="list", because Safari drops the list role when the bullets are hidden. Name it with aria-label or a heading.',
          'Reading and Tab order are the order in the code. Alignment and wrapping never change it.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'genuxGap() and the gap names are exported from GenUXFlex and shared by Grid and Space, so the same name is the same distance everywhere.',
          'Flex has no color, border or motion of its own. The component size changes the controls inside it, not the gap.',
          'A child that holds long text needs min-width: 0 to shrink; a nested GenUXFlex already has it.',
          'Uses the installed Ant Design 6.6.6 Flex; no package was added.',
        ]}
      />
    );
  return null;
}
