import { DocumentationList, type TemplateProps } from '../content';
import { bidirectionalBarComponent } from '../../data/catalog-bidirectional-bar';
export const title = bidirectionalBarComponent.title;
export const description = bidirectionalBarComponent.summary;
export default function BidirectionalBar({ part }: TemplateProps) {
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
      items={
        part === 'usage' ? bidirectionalBarComponent.whenToUse : bidirectionalBarComponent[part]
      }
    />
  );
}
