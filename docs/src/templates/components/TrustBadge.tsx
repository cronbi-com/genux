import { DocumentationList, type TemplateProps } from '../content';
import { trustBadgeComponent } from '../../data/catalog-trust-badge';
export const title = trustBadgeComponent.title;
export const description = trustBadgeComponent.summary;
export default function TrustBadge({ part }: TemplateProps) {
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
      items={part === 'usage' ? trustBadgeComponent.whenToUse : trustBadgeComponent[part]}
    />
  );
}
