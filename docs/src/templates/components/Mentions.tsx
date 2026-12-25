import { DocumentationList, type TemplateProps } from '../content';
import { mentionsComponent } from '../../data/catalog-mentions';
export const title = mentionsComponent.title;
export const description = mentionsComponent.summary;
export default function Mentions({ part }: TemplateProps) {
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
      items={part === 'usage' ? mentionsComponent.whenToUse : mentionsComponent[part]}
    />
  );
}
