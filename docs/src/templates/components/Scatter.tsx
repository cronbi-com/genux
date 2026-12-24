import { DocumentationList, type TemplateProps } from '../content';
import { scatterComponent } from '../../data/catalog-scatter';
export const title = scatterComponent.title;
export const description = scatterComponent.summary;
export default function Scatter({ part }: TemplateProps) {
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
      items={part === 'usage' ? scatterComponent.whenToUse : scatterComponent[part]}
    />
  );
}
