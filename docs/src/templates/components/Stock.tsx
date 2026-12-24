import { DocumentationList, type TemplateProps } from '../content';
import { stockComponent } from '../../data/catalog-stock';
export const title = stockComponent.title;
export const description = stockComponent.summary;
export default function Stock({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? stockComponent.whenToUse : stockComponent[part]} />
  );
}
