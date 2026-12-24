import { DocumentationList, type TemplateProps } from '../content';
import { timelineComponent } from '../../data/catalog-timeline';
export const title = timelineComponent.title;
export const description = timelineComponent.summary;
export default function Timeline({ part }: TemplateProps) {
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
      items={part === 'usage' ? timelineComponent.whenToUse : timelineComponent[part]}
    />
  );
}
