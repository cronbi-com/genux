// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Flow graph';
export const description = 'Steps and decisions in the order in which they happen.';

export default function FlowGraph({ part }: TemplateProps) {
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
          'Use it when steps branch or meet again, for example in an approval or a return.',
          'Use Steps for one path that a person works through on the page.',
          'Use Flow direction graph when the amount on each link matters.',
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
          'Write the answer of a decision on its links, for example Yes and No.',
          'The drawing library loads in the browser, and only on a page that shows a diagram. Until then the items stand in a simple list.',
          'Text keeps its normal size. When the drawing is wider than the page, it scrolls inside its own area.',
          'Import it from genux/graphs. The base genux entry never loads the drawing library.',
        ]}
      />
    );
  return null;
}
