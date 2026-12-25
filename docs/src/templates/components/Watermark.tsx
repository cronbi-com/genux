import { DocumentationList, type TemplateProps } from '../content';
import { watermarkComponent } from '../../data/catalog-watermark';
export const title = watermarkComponent.title;
export const description = watermarkComponent.summary;
export default function Watermark({ part }: TemplateProps) {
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
      items={part === 'usage' ? watermarkComponent.whenToUse : watermarkComponent[part]}
    />
  );
}
