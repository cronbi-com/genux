import { DocumentationList, type TemplateProps } from '../content';
import { sharePreviewComponent } from '../../data/catalog-share-preview';
export const title = sharePreviewComponent.title;
export const description = sharePreviewComponent.summary;
export default function SharePreview({ part }: TemplateProps) {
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
      items={part === 'usage' ? sharePreviewComponent.whenToUse : sharePreviewComponent[part]}
    />
  );
}
