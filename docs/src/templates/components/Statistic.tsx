import { DocumentationList, type TemplateProps } from '../content';
import { statisticComponent } from '../../data/catalog-statistic';
export const title = statisticComponent.title;
export const description = statisticComponent.summary;
export default function Statistic({ part }: TemplateProps) {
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
      items={part === 'usage' ? statisticComponent.whenToUse : statisticComponent[part]}
    />
  );
}
