import { DocumentationList, type TemplateProps } from '../content';
import { calendarComponent } from '../../data/catalog-calendar';
export const title = calendarComponent.title;
export const description = calendarComponent.summary;
export default function Calendar({ part }: TemplateProps) {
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
      items={part === 'usage' ? calendarComponent.whenToUse : calendarComponent[part]}
    />
  );
}
