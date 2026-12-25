import { DocumentationList, type TemplateProps } from '../content';
import { treemapComponent } from '../../data/catalog-treemap';
export const title = treemapComponent.title;
export const description = treemapComponent.summary;
export default function Treemap({ part }: TemplateProps) {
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
      items={part === 'usage' ? treemapComponent.whenToUse : treemapComponent[part]}
    />
  );
}
