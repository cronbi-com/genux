import { DocumentationList, type TemplateProps } from '../content';
import { violinComponent } from '../../data/catalog-violin';
export const title = violinComponent.title;
export const description = violinComponent.summary;
export default function Violin({ part }: TemplateProps) {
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
      items={part === 'usage' ? violinComponent.whenToUse : violinComponent[part]}
    />
  );
}
