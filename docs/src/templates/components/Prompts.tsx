// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'Prompts';
export const description =
  'Ready questions that help a person start a conversation without typing.';

export default function Prompts({ part }: TemplateProps) {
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
          'Use Prompts beside Welcome or above the message field, with three to six questions a person really asks.',
          'Add a description when the question alone does not say what comes back.',
          'Use Menu or links to move between pages, and ButtonGroup for actions that belong to a record.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'Every question is a real button: Tab reaches it, Enter and Space press it. Native items react to a pointer only.',
          'The set and every group have a name, so a screen reader says where the questions belong.',
          'A disabled question cannot be pressed or reached with Tab. Say the reason in its description.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'Put the chosen text into the message field instead of sending it at once, so a person can change it first.',
          'Move focus to the field only when the person expects to type next.',
          'If one question in a set has a description, give all of them one, so the set looks even.',
          'Import it from genux/genux. The base genux entry never loads Ant Design X.',
        ]}
      />
    );
  return null;
}
