import { DocumentationList, type TemplateProps } from '../content';
import { systemNotificationComponent } from '../../data/catalog-system-notification';
export const title = systemNotificationComponent.title;
export const description = systemNotificationComponent.summary;
export default function SystemNotification({ part }: TemplateProps) {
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
      items={
        part === 'usage' ? systemNotificationComponent.whenToUse : systemNotificationComponent[part]
      }
    />
  );
}
