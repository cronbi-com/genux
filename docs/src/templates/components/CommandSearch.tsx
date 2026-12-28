import { DocumentationList, type TemplateProps } from '../content';
import { commandSearchComponent } from '../../data/catalog-command-search';
export const title = commandSearchComponent.title;
export const description = commandSearchComponent.summary;
export default function CommandSearch({ part }: TemplateProps) {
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
      items={part === 'usage' ? commandSearchComponent.whenToUse : commandSearchComponent[part]}
    />
  );
}
