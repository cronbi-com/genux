import { DocumentationList, type TemplateProps } from '../content';
import { colorPickerComponent } from '../../data/catalog-color-picker';
export const title = colorPickerComponent.title;
export const description = colorPickerComponent.summary;
export default function ColorPicker({ part }: TemplateProps) {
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
      items={part === 'usage' ? colorPickerComponent.whenToUse : colorPickerComponent[part]}
    />
  );
}
