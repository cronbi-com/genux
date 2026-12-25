import { DocumentationList, type TemplateProps } from '../content';
import { lineComponent } from '../../data/catalog-line';
export const title = lineComponent.title;
export const description = lineComponent.summary;
export default function Line({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? lineComponent.whenToUse : lineComponent[part]} />
  );
}
