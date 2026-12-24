import { DocumentationList, type TemplateProps } from '../content';
import { tinyComponent } from '../../data/catalog-tiny';
export const title = tinyComponent.title;
export const description = tinyComponent.summary;
export default function Tiny({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? tinyComponent.whenToUse : tinyComponent[part]} />
  );
}
