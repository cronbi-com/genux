import { DocumentationList, type TemplateProps } from '../content';
import { rankBadgeComponent } from '../../data/catalog-rank-badge';
export const title = rankBadgeComponent.title;
export const description = rankBadgeComponent.summary;
export default function RankBadge({ part }: TemplateProps) {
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
      items={part === 'usage' ? rankBadgeComponent.whenToUse : rankBadgeComponent[part]}
    />
  );
}
