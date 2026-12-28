import { DocumentationList, type TemplateProps } from '../content';
import { priceTiersComponent } from '../../data/catalog-price-tiers';
export const title = priceTiersComponent.title;
export const description = priceTiersComponent.summary;
export default function PriceTiers({ part }: TemplateProps) {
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
      items={part === 'usage' ? priceTiersComponent.whenToUse : priceTiersComponent[part]}
    />
  );
}
