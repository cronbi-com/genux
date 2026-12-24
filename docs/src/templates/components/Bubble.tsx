import { DocumentationList, type TemplateProps } from '../content';
import { bubbleComponent } from '../../data/catalog-bubble';
export const title = bubbleComponent.title;
export const description = bubbleComponent.summary;
export default function Bubble({ part }: TemplateProps) {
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
      items={part === 'usage' ? bubbleComponent.whenToUse : bubbleComponent[part]}
    />
  );
}
