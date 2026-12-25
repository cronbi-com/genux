import { DocumentationList, type TemplateProps } from '../content';
import { senderComponent } from '../../data/catalog-sender';
export const title = senderComponent.title;
export const description = senderComponent.summary;
export default function Sender({ part }: TemplateProps) {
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
      items={part === 'usage' ? senderComponent.whenToUse : senderComponent[part]}
    />
  );
}
