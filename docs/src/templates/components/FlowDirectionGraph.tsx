// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Flow direction graph';
export const description =
  'Amounts that move from one place to the next; a wider link carries more.';

export default function FlowDirectionGraph({ part }: TemplateProps) {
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
          'Use it to show how much moves between places, for example visits, stock or money.',
          'Use Flow graph when only the order of the steps matters.',
          'Use Chart to compare amounts that do not move.',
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
          'Use one unit for all values and name it in the title or the description.',
          'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
          'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
          'Import it from genux/graphs. The base genux entry never loads the drawing library.',
        ]}
      />
    );
  return null;
}
