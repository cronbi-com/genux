import { DocumentationList, type TemplateProps } from '../content';
import { folderComponent } from '../../data/catalog-folder';
export const title = folderComponent.title;
export const description = folderComponent.summary;
export default function Folder({ part }: TemplateProps) {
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
      items={part === 'usage' ? folderComponent.whenToUse : folderComponent[part]}
    />
  );
}
