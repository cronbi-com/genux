import { DocumentationList, type TemplateProps } from '../content';
import { descriptionsComponent } from '../../data/catalog-descriptions';
export const title = descriptionsComponent.title;
export const description = descriptionsComponent.summary;
export default function Descriptions({ part }: TemplateProps) {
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
      items={part === 'usage' ? descriptionsComponent.whenToUse : descriptionsComponent[part]}
    />
  );
}
