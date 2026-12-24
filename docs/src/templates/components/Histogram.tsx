import { DocumentationList, type TemplateProps } from '../content';
import { histogramComponent } from '../../data/catalog-histogram';
export const title = histogramComponent.title;
export const description = histogramComponent.summary;
export default function Histogram({ part }: TemplateProps) {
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
      items={part === 'usage' ? histogramComponent.whenToUse : histogramComponent[part]}
    />
  );
}
