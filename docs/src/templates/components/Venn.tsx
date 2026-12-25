import { DocumentationList, type TemplateProps } from '../content';
import { vennComponent } from '../../data/catalog-venn';
export const title = vennComponent.title;
export const description = vennComponent.summary;
export default function Venn({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? vennComponent.whenToUse : vennComponent[part]} />
  );
}
