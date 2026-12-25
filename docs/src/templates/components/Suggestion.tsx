import { DocumentationList, type TemplateProps } from '../content';
import { suggestionComponent } from '../../data/catalog-suggestion';
export const title = suggestionComponent.title;
export const description = suggestionComponent.summary;
export default function Suggestion({ part }: TemplateProps) {
  if (part === 'introduction')
    return (
      <>
        <h1 data-i18n={title}>{title}</h1>
        <p className="lead" data-i18n={description}>
          {description}
        </p>
      </>
    );
  return (
    <DocumentationList
      items={part === 'usage' ? suggestionComponent.whenToUse : suggestionComponent[part]}
    />
  );
}
