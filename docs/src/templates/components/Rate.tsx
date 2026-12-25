import { DocumentationList, type TemplateProps } from '../content';
import { rateComponent } from '../../data/catalog-rate';
export const title = rateComponent.title;
export const description = rateComponent.summary;
export default function Rate({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? rateComponent.whenToUse : rateComponent[part]} />
  );
}
