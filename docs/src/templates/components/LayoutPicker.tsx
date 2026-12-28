import { DocumentationList, type TemplateProps } from '../content';
import { layoutPickerComponent } from '../../data/catalog-layout-picker';
export const title = layoutPickerComponent.title;
export const description = layoutPickerComponent.summary;
export default function LayoutPicker({ part }: TemplateProps) {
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
      items={part === 'usage' ? layoutPickerComponent.whenToUse : layoutPickerComponent[part]}
    />
  );
}
