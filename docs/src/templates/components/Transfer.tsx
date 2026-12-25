import { DocumentationList, type TemplateProps } from '../content';
import { transferComponent } from '../../data/catalog-transfer';
export const title = transferComponent.title;
export const description = transferComponent.summary;
export default function Transfer({ part }: TemplateProps) {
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
      items={part === 'usage' ? transferComponent.whenToUse : transferComponent[part]}
    />
  );
}
