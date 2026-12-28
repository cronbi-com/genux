import { DocumentationList, type TemplateProps } from '../content';
import { socialProofComponent } from '../../data/catalog-social-proof';
export const title = socialProofComponent.title;
export const description = socialProofComponent.summary;
export default function SocialProof({ part }: TemplateProps) {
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
      items={part === 'usage' ? socialProofComponent.whenToUse : socialProofComponent[part]}
    />
  );
}
