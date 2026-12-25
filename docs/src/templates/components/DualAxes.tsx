import { DocumentationList, type TemplateProps } from '../content';
import { dualAxesComponent } from '../../data/catalog-dual-axes';
export const title = dualAxesComponent.title;
export const description = dualAxesComponent.summary;
export default function DualAxes({ part }: TemplateProps) {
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
      items={part === 'usage' ? dualAxesComponent.whenToUse : dualAxesComponent[part]}
    />
  );
}
