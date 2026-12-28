import { DocumentationList, type TemplateProps } from '../content';
import { orderPanelComponent } from '../../data/catalog-order-panel';
export const title = orderPanelComponent.title;
export const description = orderPanelComponent.summary;
export default function OrderPanel({ part }: TemplateProps) {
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
      items={part === 'usage' ? orderPanelComponent.whenToUse : orderPanelComponent[part]}
    />
  );
}
