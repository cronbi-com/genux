import { DocumentationList, type TemplateProps } from '../content';
import { regionSelectorComponent } from '../../data/catalog-region-selector';
export const title = regionSelectorComponent.title;
export const description = regionSelectorComponent.summary;
export default function RegionSelector({ part }: TemplateProps) {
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
      items={part === 'usage' ? regionSelectorComponent.whenToUse : regionSelectorComponent[part]}
    />
  );
}
