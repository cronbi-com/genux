import { DocumentationList, type TemplateProps } from '../content';
import { imageComponent } from '../../data/catalog-image';
export const title = imageComponent.title;
export const description = imageComponent.summary;
export default function Image({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? imageComponent.whenToUse : imageComponent[part]} />
  );
}
