import { DocumentationList, type TemplateProps } from '../content';
import { priceComponent } from '../../data/catalog-price';
export const title = priceComponent.title;
export const description = priceComponent.summary;
export default function Price({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? priceComponent.whenToUse : priceComponent[part]} />
  );
}
