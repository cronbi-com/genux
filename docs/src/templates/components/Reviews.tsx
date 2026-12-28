import { DocumentationList, type TemplateProps } from '../content';
import { reviewsComponent } from '../../data/catalog-reviews';
export const title = reviewsComponent.title;
export const description = reviewsComponent.summary;
export default function Reviews({ part }: TemplateProps) {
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
      items={part === 'usage' ? reviewsComponent.whenToUse : reviewsComponent[part]}
    />
  );
}
