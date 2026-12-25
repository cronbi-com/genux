// Page-specific documentation composition. Product adapters, API and live demos stay shared.
import { DocumentationList, type TemplateProps } from '../content';

export const title = 'XProvider';
export const description =
  'One place for the theme, the language and the shared defaults of every conversation component.';

export default function XProvider({ part }: TemplateProps) {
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
          'Put one XProvider around a conversation: Welcome, Prompts, Think, and the message list and field beside them.',
          'Use messages to replace a single built-in word, such as the name of a new conversation. All other words keep the page language.',
          'Keep GenUXProvider above it. That one owns mode, size and colours for the whole page; a page without conversation parts needs no XProvider.',
        ]}
      />
    );
  if (part === 'accessibility')
    return (
      <DocumentationList
        items={[
          'The provider adds no element and no Tab stop.',
          'Built-in names for buttons and messages follow the page language, so a screen reader does not switch language inside a conversation.',
          'A replaced word becomes the name of the button. Keep it short and say what the button does.',
        ]}
      />
    );
  if (part === 'notes')
    return (
      <DocumentationList
        items={[
          'Ant Design X 2.9.0 brings English and Chinese words only. The Turkish words come from the GenUX message catalog.',
          'A language change keeps typed text, open steps and focus.',
          'Use one provider for each conversation. An inner provider starts again from the page language and its own settings.',
          'Import it from genux/genux. The base genux entry never loads Ant Design X.',
        ]}
      />
    );
  return null;
}
