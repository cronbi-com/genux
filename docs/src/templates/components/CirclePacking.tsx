import { DocumentationList, type TemplateProps } from '../content';
import { circlePackingComponent } from '../../data/catalog-circle-packing';
export const title = circlePackingComponent.title;
export const description = circlePackingComponent.summary;
export default function CirclePacking({ part }: TemplateProps) {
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
      items={part === 'usage' ? circlePackingComponent.whenToUse : circlePackingComponent[part]}
    />
  );
}
