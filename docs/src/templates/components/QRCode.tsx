import { DocumentationList, type TemplateProps } from '../content';
import { qrCodeComponent } from '../../data/catalog-qr-code';
export const title = qrCodeComponent.title;
export const description = qrCodeComponent.summary;
export default function QRCode({ part }: TemplateProps) {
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
      items={part === 'usage' ? qrCodeComponent.whenToUse : qrCodeComponent[part]}
    />
  );
}
