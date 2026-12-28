import { DocumentationList, type TemplateProps } from '../content';
import { maskedValueComponent } from '../../data/catalog-masked-value';
export const title = maskedValueComponent.title;
export const description = maskedValueComponent.summary;
export default function MaskedValue({ part }: TemplateProps) {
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
      items={part === 'usage' ? maskedValueComponent.whenToUse : maskedValueComponent[part]}
    />
  );
}
