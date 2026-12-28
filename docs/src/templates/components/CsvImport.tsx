import { DocumentationList, type TemplateProps } from '../content';
import { csvImportComponent } from '../../data/catalog-csv-import';
export const title = csvImportComponent.title;
export const description = csvImportComponent.summary;
export default function CsvImport({ part }: TemplateProps) {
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
      items={part === 'usage' ? csvImportComponent.whenToUse : csvImportComponent[part]}
    />
  );
}
