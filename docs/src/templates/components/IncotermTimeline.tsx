import { DocumentationList, type TemplateProps } from '../content';
import { incotermTimelineComponent } from '../../data/catalog-incoterm-timeline';
export const title = incotermTimelineComponent.title;
export const description = incotermTimelineComponent.summary;
export default function IncotermTimeline({ part }: TemplateProps) {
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
      items={
        part === 'usage' ? incotermTimelineComponent.whenToUse : incotermTimelineComponent[part]
      }
    />
  );
}
