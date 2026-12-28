import { DocumentationList, type TemplateProps } from '../content';
import { notificationPreviewComponent } from '../../data/catalog-notification-preview';
export const title = notificationPreviewComponent.title;
export const description = notificationPreviewComponent.summary;
export default function NotificationPreview({ part }: TemplateProps) {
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
        part === 'usage'
          ? notificationPreviewComponent.whenToUse
          : notificationPreviewComponent[part]
      }
    />
  );
}
