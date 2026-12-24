// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Affix';
export const description =
  'Keep one toolbar, save bar or summary in view while a long area scrolls. It stops at the chosen edge and returns to its own place.';

export default function Affix({ part }: TemplateProps) {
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
          'Use it when people need the same action or figure from any point of a long page, form or list.',
          'Pin one short element per edge. A tall pinned area leaves too little room to read, most of all on a phone.',
          'Use Fab for a floating action that belongs to the whole screen and not to one area.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Pinned content keeps its place in the reading and Tab order. It is moved visually, never copied.',
          'Pinned content can cover a focused control. Give the scroll area scroll-padding of at least the pinned height, as the examples do.',
          'A scroll area without focusable content needs tabIndex={0}, a role and a name so keyboard users can scroll it.',
          'Being pinned is not announced, because the content does not change. Announce the result of its actions instead.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'The place in the text keeps its height while content is pinned, so nothing below jumps.',
          'For a scroll area inside a page, add contain: paint to its frame. Pinned content then clips and moves with that area.',
          'Pinned content stays below dialogs, menus and other overlays.',
          'Only the surface color and shadow ease, in both directions. Reduced motion makes the change instant.',
        ]}
      />
    );
  return null;
}
