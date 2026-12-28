import { DocumentationList, type TemplateProps } from '../content';
import { readConsentComponent } from '../../data/catalog-read-consent';
export const title = readConsentComponent.title;
export const description = readConsentComponent.summary;
export default function ReadConsent({ part }: TemplateProps) {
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
      items={part === 'usage' ? readConsentComponent.whenToUse : readConsentComponent[part]}
    />
  );
}
