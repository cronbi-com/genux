import { DocumentationList, type TemplateProps } from '../content';
import { thoughtChainComponent } from '../../data/catalog-thought-chain';
export const title = thoughtChainComponent.title;
export const description = thoughtChainComponent.summary;
export default function ThoughtChain({ part }: TemplateProps) {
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
      items={part === 'usage' ? thoughtChainComponent.whenToUse : thoughtChainComponent[part]}
    />
  );
}
