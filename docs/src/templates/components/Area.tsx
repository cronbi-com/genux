import { DocumentationList, type TemplateProps } from '../content';
import { areaComponent } from '../../data/catalog-area';
export const title = areaComponent.title;
export const description = areaComponent.summary;
export default function Area({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? areaComponent.whenToUse : areaComponent[part]} />
  );
}
