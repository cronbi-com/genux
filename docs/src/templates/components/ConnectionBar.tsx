import { DocumentationList, type TemplateProps } from '../content';
import { connectionBarComponent } from '../../data/catalog-connection-bar';
export const title = connectionBarComponent.title;
export const description = connectionBarComponent.summary;
export default function ConnectionBar({ part }: TemplateProps) {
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
      items={part === 'usage' ? connectionBarComponent.whenToUse : connectionBarComponent[part]}
    />
  );
}
