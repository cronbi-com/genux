// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Think';
export const description =
  'A line above an answer that opens the steps behind it and shows when work is still going on.';

export default function Think({ part }: TemplateProps) {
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
          'Use Think when an answer was prepared in steps that a person may want to check.',
          'Keep it closed when the answer is ready, and open it while the work goes on only when the steps help the person waiting.',
          'Use Steps for a process a person works through, and Progress when the remaining part can be measured.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'The toggle is a real button with its open state. Tab reaches it, Enter and Space open and close it, and focus stays on it.',
          'The turning icon is decorative. Change the title too, for example from "Checking the orders" to "Checked the orders".',
          'A changed title is not read aloud by itself. When the change matters, add one short status line beside it.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'Show only steps that really took place. Do not write invented reasoning to fill the time.',
          'The page decides when to close the steps. Do not close them while a person is reading.',
          'Opening and closing use the shared motion time. With reduced motion the steps appear at once.',
          'Import it from genux/genux. The base genux entry never loads Ant Design X.',
        ]}
      />
    );
  return null;
}
