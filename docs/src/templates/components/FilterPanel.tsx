import { DocumentationList, type TemplateProps } from '../content';
import { filterPanelComponent } from '../../data/catalog-filter-panel';
export const title = filterPanelComponent.title;
export const description = filterPanelComponent.summary;
export default function FilterPanel({ part }: TemplateProps) {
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
      items={part === 'usage' ? filterPanelComponent.whenToUse : filterPanelComponent[part]}
    />
  );
}
