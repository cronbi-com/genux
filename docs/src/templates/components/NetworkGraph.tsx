// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Network graph';
export const description = 'Items that are linked in any direction, without a first or a last one.';

export default function NetworkGraph({ part }: TemplateProps) {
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
          'Use it when the links themselves are the message, for example systems that share data.',
          'Use Organization chart or Indented tree when every item has one place above it.',
          'Use a table when there are more than about thirty items.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Every item is a real button. The whole diagram is one Tab stop; arrow keys move to the closest item, Home and End to the first and the last one.',
          'Each item tells its links in words, and the line below the drawing shows them for the selected item.',
          'The drawn links are hidden from screen readers. The table below holds every item and every link.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'The distance between two items has no meaning.',
          'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
          'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
          'Import it from genux/graphs. The base genux entry never loads the drawing library.',
        ]}
      />
    );
  return null;
}
