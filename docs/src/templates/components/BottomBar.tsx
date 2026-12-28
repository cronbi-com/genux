import { DocumentationList, type TemplateProps } from '../content';
import { bottomBarComponent } from '../../data/catalog-bottom-bar';
export const title = bottomBarComponent.title;
export const description = bottomBarComponent.summary;
export default function BottomBar({ part }: TemplateProps) {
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
      items={part === 'usage' ? bottomBarComponent.whenToUse : bottomBarComponent[part]}
    />
  );
}
