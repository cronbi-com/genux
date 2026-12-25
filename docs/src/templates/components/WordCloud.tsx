import { DocumentationList, type TemplateProps } from '../content';
import { wordCloudComponent } from '../../data/catalog-word-cloud';
export const title = wordCloudComponent.title;
export const description = wordCloudComponent.summary;
export default function WordCloud({ part }: TemplateProps) {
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
      items={part === 'usage' ? wordCloudComponent.whenToUse : wordCloudComponent[part]}
    />
  );
}
