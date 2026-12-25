import { DocumentationList, type TemplateProps } from '../content';
import { treeComponent } from '../../data/catalog-tree';
export const title = treeComponent.title;
export const description = treeComponent.summary;
export default function Tree({ part }: TemplateProps) {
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
    <DocumentationList items={part === 'usage' ? treeComponent.whenToUse : treeComponent[part]} />
  );
}
