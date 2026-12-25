// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Mind map';
export const description = 'Ideas on both sides of one subject.';

export default function MindMap({ part }: TemplateProps) {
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
          'Use it to collect ideas around one subject, for example in a meeting.',
          'Use Fishbone when the ideas are causes of one problem.',
          'Use Indented tree when the order of the items matters.',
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
          'A branch button tells its open state. Closed items leave the drawing and stay in the table.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'In a narrow place the same data appears as an indented tree, so nothing has to be scrolled sideways.',
          'One to three words for each idea keep the map easy to read.',
          'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
          'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
          'Import it from genux/graphs. The base genux entry never loads the drawing library.',
        ]}
      />
    );
  return null;
}
