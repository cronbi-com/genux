import { DocumentationList, type TemplateProps } from '../content';
import { boxComponent } from '../../data/catalog-box';
export const title = boxComponent.title;
export const description = boxComponent.summary;
export default function Box({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? boxComponent.whenToUse : boxComponent[part]} />
  );
}
