import { DocumentationList, type TemplateProps } from '../content';
import { variableListComponent } from '../../data/catalog-variable-list';
export const title = variableListComponent.title;
export const description = variableListComponent.summary;
export default function VariableList({ part }: TemplateProps) {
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
      items={part === 'usage' ? variableListComponent.whenToUse : variableListComponent[part]}
    />
  );
}
