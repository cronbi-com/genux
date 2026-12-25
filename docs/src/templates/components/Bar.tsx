import { DocumentationList, type TemplateProps } from '../content';
import { barComponent } from '../../data/catalog-bar';
export const title = barComponent.title;
export const description = barComponent.summary;
export default function Bar({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? barComponent.whenToUse : barComponent[part]} />
  );
}
