import { DocumentationList, type TemplateProps } from '../content';
import { attachmentsComponent as page } from '../../data/catalog-attachments';
export const title = page.title;
export const description = page.summary;
export default function Attachments({ part }: TemplateProps) {
  if (part === 'introduction')
    return (
      <>
        <h1 data-i18n={title}>{title}</h1>
        <p className="lead" data-i18n={description}>
          {description}
        </p>
      </>
    );
  return <DocumentationList items={part === 'usage' ? page.whenToUse : page[part]} />;
}
