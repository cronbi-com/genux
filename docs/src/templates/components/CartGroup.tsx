import { DocumentationList, type TemplateProps } from '../content';
import { cartGroupComponent } from '../../data/catalog-cart-group';
export const title = cartGroupComponent.title;
export const description = cartGroupComponent.summary;
export default function CartGroup({ part }: TemplateProps) {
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
      items={part === 'usage' ? cartGroupComponent.whenToUse : cartGroupComponent[part]}
    />
  );
}
