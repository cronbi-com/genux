// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Menu';
export const description =
  'Show the places a person can go to and mark where they are. The same list works beside the page, as a bar above it, or as a rail of icons.';

export default function Menu({ part }: TemplateProps) {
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
          'For the main sections of an application, in a sidebar or in a bar at the top.',
          'Group long lists, or put related pages into a branch, so people scan names instead of reading everything.',
          'Use Dropdown for actions on one thing, Tabs for views of one subject, and Breadcrumb for the way back.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Tab reaches the current item, a second Tab leaves the menu and closes an open popup.',
          'Up and Down move in a list, Left and Right in a bar. Home and End reach the first and last item. Disabled items are skipped.',
          'Enter or Space chooses an item or opens a branch. Right opens and Left or Escape closes a popup, and focus returns to its title.',
          'The current item is marked by text color, tint and one edge, and announced as the current page.',
          'Keyboard focus uses one start edge, never a ring. Collapsed items keep their full names. Text stays at least 14 CSS px in Outfit.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'Rows follow the shared size profile: 48, 56 and 64 px. Colors, radius and motion come from the central roles.',
          'Entries that do not fit into a bar move into More. The entry that holds the current page carries the mark.',
          'Long names wrap in a list. In a bar they stay on one line, so keep them short.',
          'The menu is not a landmark. Place it inside a named sidebar or nav element.',
        ]}
      />
    );
  return null;
}
