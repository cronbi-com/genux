import { DocumentationList, type TemplateProps } from '../content';
import { treeSelectComponent } from '../../data/catalog-tree-select';
export const title = treeSelectComponent.title;
export const description = treeSelectComponent.summary;
export default function TreeSelect({ part }: TemplateProps) {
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
      items={part === 'usage' ? treeSelectComponent.whenToUse : treeSelectComponent[part]}
    />
  );
}
