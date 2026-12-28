import { DocumentationList, type TemplateProps } from '../content';
import { searchPreviewComponent } from '../../data/catalog-search-preview';
export const title = searchPreviewComponent.title;
export const description = searchPreviewComponent.summary;
export default function SearchPreview({ part }: TemplateProps) {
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
      items={part === 'usage' ? searchPreviewComponent.whenToUse : searchPreviewComponent[part]}
    />
  );
}
