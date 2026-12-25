import { DocumentationList, type TemplateProps } from '../content';
import { sourcesComponent } from '../../data/catalog-sources';
export const title = sourcesComponent.title;
export const description = sourcesComponent.summary;
export default function Sources({ part }: TemplateProps) {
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
      items={part === 'usage' ? sourcesComponent.whenToUse : sourcesComponent[part]}
    />
  );
}
