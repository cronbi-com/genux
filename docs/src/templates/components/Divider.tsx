import { DocumentationList, type TemplateProps } from '../content';
import { dividerComponent } from '../../data/catalog-divider';
export const title = dividerComponent.title;
export const description = dividerComponent.summary;
export default function Divider({ part }: TemplateProps) {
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
      items={part === 'usage' ? dividerComponent.whenToUse : dividerComponent[part]}
    />
  );
}
