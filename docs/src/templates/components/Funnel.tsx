import { DocumentationList, type TemplateProps } from '../content';
import { funnelComponent } from '../../data/catalog-funnel';
export const title = funnelComponent.title;
export const description = funnelComponent.summary;
export default function Funnel({ part }: TemplateProps) {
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
      items={part === 'usage' ? funnelComponent.whenToUse : funnelComponent[part]}
    />
  );
}
