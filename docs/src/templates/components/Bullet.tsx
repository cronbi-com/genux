import { DocumentationList, type TemplateProps } from '../content';
import { bulletComponent } from '../../data/catalog-bullet';
export const title = bulletComponent.title;
export const description = bulletComponent.summary;
export default function Bullet({ part }: TemplateProps) {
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
      items={part === 'usage' ? bulletComponent.whenToUse : bulletComponent[part]}
    />
  );
}
