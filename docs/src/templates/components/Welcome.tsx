// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Welcome';
export const description =
  'The first lines of a conversation: a greeting, what a person can ask here and one possible action.';

export default function Welcome({ part }: TemplateProps) {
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
          'Use Welcome at the top of a conversation that has no messages yet.',
          'Use the filled surface beside other content, and borderless when Welcome opens an empty page.',
          'Use an empty state when something is missing or a search finds nothing, and Alert when a person has to act.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'The title is a level 4 heading. Place Welcome under a level 3 heading, so the outline of the page has no gap.',
          'A GenUX icon is decorative and hidden from screen readers. Give GenUXAvatar its own name only when it adds information.',
          'Actions in extra come after the title in the reading order and keep their own names.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'In a narrow place the action moves under the title and the text moves under the icon.',
          'Welcome does not move focus. When the first message replaces it, keep focus in the message field.',
          'Do not promise what the service cannot do. The description names the subjects that really work.',
          'Import it from genux/genux. The base genux entry never loads Ant Design X.',
        ]}
      />
    );
  return null;
}
