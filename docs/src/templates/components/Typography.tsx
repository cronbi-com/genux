import { DocumentationList, type TemplateProps } from '../content';
import { typographyComponent } from '../../data/catalog-typography';

export const title = typographyComponent.title;
export const description = typographyComponent.summary;

export default function Typography({ part }: TemplateProps) {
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
      items={part === 'usage' ? typographyComponent.whenToUse : typographyComponent[part]}
    />
  );
}
