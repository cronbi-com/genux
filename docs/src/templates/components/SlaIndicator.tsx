import { DocumentationList, type TemplateProps } from '../content';
import { slaIndicatorComponent } from '../../data/catalog-sla-indicator';
export const title = slaIndicatorComponent.title;
export const description = slaIndicatorComponent.summary;
export default function SlaIndicator({ part }: TemplateProps) {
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
      items={part === 'usage' ? slaIndicatorComponent.whenToUse : slaIndicatorComponent[part]}
    />
  );
}
