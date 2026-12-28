import { DocumentationList, type TemplateProps } from '../content';
import { variantWizardComponent } from '../../data/catalog-variant-wizard';
export const title = variantWizardComponent.title;
export const description = variantWizardComponent.summary;
export default function VariantWizard({ part }: TemplateProps) {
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
      items={part === 'usage' ? variantWizardComponent.whenToUse : variantWizardComponent[part]}
    />
  );
}
