import { DocumentationList, type TemplateProps } from '../content';
import { scanInputComponent } from '../../data/catalog-scan-input';
export const title = scanInputComponent.title;
export const description = scanInputComponent.summary;
export default function ScanInput({ part }: TemplateProps) {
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
      items={part === 'usage' ? scanInputComponent.whenToUse : scanInputComponent[part]}
    />
  );
}
