import { DocumentationList, type TemplateProps } from '../content';
import { commerceCardComponent } from '../../data/catalog-commerce-card';
export const title = commerceCardComponent.title;
export const description = commerceCardComponent.summary;
export default function CommerceCard({ part }: TemplateProps) {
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
      items={part === 'usage' ? commerceCardComponent.whenToUse : commerceCardComponent[part]}
    />
  );
}
