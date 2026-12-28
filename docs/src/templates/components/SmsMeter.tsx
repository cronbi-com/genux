import { DocumentationList, type TemplateProps } from '../content';
import { smsMeterComponent } from '../../data/catalog-sms-meter';
export const title = smsMeterComponent.title;
export const description = smsMeterComponent.summary;
export default function SmsMeter({ part }: TemplateProps) {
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
      items={part === 'usage' ? smsMeterComponent.whenToUse : smsMeterComponent[part]}
    />
  );
}
