import { DocumentationList, type TemplateProps } from '../content';
import { drillMenuComponent } from '../../data/catalog-drill-menu';
export const title = drillMenuComponent.title;
export const description = drillMenuComponent.summary;
export default function DrillMenu({ part }: TemplateProps) {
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
      items={part === 'usage' ? drillMenuComponent.whenToUse : drillMenuComponent[part]}
    />
  );
}
