import { DocumentationList, type TemplateProps } from '../content';
import { consentBannerComponent } from '../../data/catalog-consent-banner';
export const title = consentBannerComponent.title;
export const description = consentBannerComponent.summary;
export default function ConsentBanner({ part }: TemplateProps) {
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
      items={part === 'usage' ? consentBannerComponent.whenToUse : consentBannerComponent[part]}
    />
  );
}
