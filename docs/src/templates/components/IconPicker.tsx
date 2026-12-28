import { DocumentationList, type TemplateProps } from '../content';
import { iconPickerComponent } from '../../data/catalog-icon-picker';
export const title = iconPickerComponent.title;
export const description = iconPickerComponent.summary;
export default function IconPicker({ part }: TemplateProps) {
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
      items={part === 'usage' ? iconPickerComponent.whenToUse : iconPickerComponent[part]}
    />
  );
}
