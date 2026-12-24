// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Indented tree';
export const description = 'A hierarchy as indented lines; every branch opens and closes.';

export default function IndentedTree({ part }: TemplateProps) {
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
          'Use it for folders, categories and other hierarchies with many items below each other.',
          'Use Menu when the items lead to pages.',
          'Use Organization chart when the levels should stand side by side.',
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
          'Three or four levels stay easy to follow. Give a deeper branch its own page.',
          'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
          'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
          'Import it from genux/graphs. The base genux entry never loads the drawing library.',
        ]}
      />
    );
  return null;
}
