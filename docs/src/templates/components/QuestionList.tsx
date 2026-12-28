import { DocumentationList, type TemplateProps } from '../content';
import { questionListComponent } from '../../data/catalog-question-list';
export const title = questionListComponent.title;
export const description = questionListComponent.summary;
export default function QuestionList({ part }: TemplateProps) {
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
      items={part === 'usage' ? questionListComponent.whenToUse : questionListComponent[part]}
    />
  );
}
