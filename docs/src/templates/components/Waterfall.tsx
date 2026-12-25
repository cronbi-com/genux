import { DocumentationList, type TemplateProps } from '../content';
import { waterfallComponent } from '../../data/catalog-waterfall';
export const title = waterfallComponent.title;
export const description = waterfallComponent.summary;
export default function Waterfall({ part }: TemplateProps) {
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
      items={part === 'usage' ? waterfallComponent.whenToUse : waterfallComponent[part]}
    />
  );
}
