import { DocumentationList, type TemplateProps } from '../content';
import { masonryComponent } from '../../data/catalog-masonry';
export const title = masonryComponent.title;
export const description = masonryComponent.summary;
export default function Masonry({ part }: TemplateProps) {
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
      items={part === 'usage' ? masonryComponent.whenToUse : masonryComponent[part]}
    />
  );
}
