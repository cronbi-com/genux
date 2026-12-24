// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Layout';
export const description =
  'Place the header, sidebar, content and footer of a page or a large panel. The sidebar collapses to a rail and becomes a bar when the layout itself is narrow.';

export default function Layout({ part }: TemplateProps) {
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
          'To frame a page or a large panel with a header, a sidebar, content and a footer.',
          'Layout follows its own width, so one frame works as a full page and inside a smaller panel.',
          'Use AdaptiveShell once, around a whole application, when its screens change between phone, tablet, desktop and TV. Use Layout for the structure inside a screen.',
          'Use AdaptiveSider when a native Ant Design Layout should follow the window width. GenUXLayoutSider follows the width of its own layout.',
          'Use Splitter when people should set the size of two panels, and Drawer when extra content may cover the page.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'A page has one main landmark. Set main on the content that fills the page; elsewhere the content is a plain block, or a named region when it has a label.',
          'The sidebar is a complementary region named by its label. Its toggle keeps one name and announces expanded or collapsed.',
          'Collapsing keeps keyboard focus on the toggle. When focused content disappears, focus moves to the toggle.',
          'Write an end sidebar after the content, so the reading order matches the picture.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'Uses the installed Ant Design Layout and its own Sider, so a Menu inside collapses with it without extra props.',
          'Below 640 CSS px of its own width the layout stacks: the sidebar becomes a closed bar above or below the content. Opening it there does not change the choice made on a wide layout.',
          'When the page sets collapsed, it owns the state at every width, including the stacked bar.',
          'Only the sidebar width, its heading and colors ease, with the shared timing in both directions. Reduced motion changes them at once.',
        ]}
      />
    );
  return null;
}
