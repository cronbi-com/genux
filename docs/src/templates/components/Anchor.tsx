// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Anchor';
export const description =
  'Show the sections of a long page as links, mark the one being read and take people straight to the others.';

export default function Anchor({ part }: TemplateProps) {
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
          'Use it for a long page or document with named sections that people look up instead of reading from start to end.',
          'Choose the vertical list when there is room beside the text. Choose the pinned row on narrow screens or for a few short names.',
          'Use Tabs when only one panel should be visible at a time, and Menu to move between pages.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'label names the navigation landmark. Give each Anchor on a page its own name.',
          'The current link carries aria-current="location" and shows a tint and an edge, so it does not depend on text color alone.',
          'Choosing a link moves focus to its section, as native page links do. The next Tab continues from there.',
          'Links keep their real address, so they can be copied or opened in a new tab.',
          'A scroll area without focusable content needs tabIndex={0}, a role and a name so keyboard users can scroll it.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'Each href needs a section with the same id, and ids must be unique on the page.',
          'A row shows the first level of links only. It scrolls sideways to keep the current link in view.',
          'At the end of the scroll area the last section becomes current, even when it is too short to reach the top edge.',
          'Back and Forward are scrolled by the browser itself. With a pinned row, give the page scroll-padding-top of the same height, so a section does not stop under the row.',
          'Links scroll smoothly to their section. With reduced motion the section is shown at once.',
          'Set history="none" when the page already uses its address for something else, such as tabs.',
        ]}
      />
    );
  return null;
}
