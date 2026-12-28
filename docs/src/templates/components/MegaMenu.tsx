import { DocumentationList, type TemplateProps } from '../content';
import { megaMenuComponent } from '../../data/catalog-mega-menu';
export const title = megaMenuComponent.title;
export const description = megaMenuComponent.summary;
export default function MegaMenu({ part }: TemplateProps) {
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
      items={part === 'usage' ? megaMenuComponent.whenToUse : megaMenuComponent[part]}
    />
  );
}
