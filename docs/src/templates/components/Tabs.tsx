// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Tabs';
export const description =
  'Show one of several related views in the same place. People switch views without leaving the page, and each view keeps what they typed.';

export default function Tabs({ part }: TemplateProps) {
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
          'To split one subject into views that people read one at a time, such as details, notes and files.',
          'Use the closable card variant when people open and close items themselves, such as records or documents.',
          'Use Menu for moving between pages, Segmented for a short choice that changes one value, and Steps for an ordered task.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Tab reaches the open tab. Arrow keys, Home and End move focus and skip disabled tabs; Enter or Space opens the focused tab.',
          'Every tab controls a named panel. The open tab is marked by text color and tint, and announced as selected.',
          'Delete or Backspace closes a focused closable tab. After a close button is pressed, focus returns to the open tab; after adding, it moves to the new tab.',
          'The More button opens the hidden tabs. Down and Up move through them, Enter opens one and Escape closes the list. Focus then returns to the button.',
          'Keyboard focus uses one start edge, never a ring. Text stays at least 14 CSS px in Outfit.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'A panel mounts when it is first opened and then stays mounted, so drafts survive switching.',
          'Rows follow the shared size profile: 48, 56 and 64 px. Colors, radius and motion come from the central roles.',
          'On touch devices Ant Design replaces the More button with swiping. A thin line shows that more tabs follow.',
          'The page decides what closing means: ask first when a tab holds unsaved work.',
        ]}
      />
    );
  return null;
}
