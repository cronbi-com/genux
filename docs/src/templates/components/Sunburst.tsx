import { DocumentationList, type TemplateProps } from '../content';
import { sunburstComponent } from '../../data/catalog-sunburst';
export const title = sunburstComponent.title;
export const description = sunburstComponent.summary;
export default function Sunburst({ part }: TemplateProps) {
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
      items={part === 'usage' ? sunburstComponent.whenToUse : sunburstComponent[part]}
    />
  );
}
