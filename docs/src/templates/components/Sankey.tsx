import { DocumentationList, type TemplateProps } from '../content';
import { sankeyComponent } from '../../data/catalog-sankey';
export const title = sankeyComponent.title;
export const description = sankeyComponent.summary;
export default function Sankey({ part }: TemplateProps) {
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
      items={part === 'usage' ? sankeyComponent.whenToUse : sankeyComponent[part]}
    />
  );
}
