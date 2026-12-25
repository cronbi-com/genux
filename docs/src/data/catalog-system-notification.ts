import type { ComponentDoc } from './catalog';
export const systemNotificationComponent: ComponentDoc = {
  slug: 'system-notification',
  title: 'System notification',
  summary:
    'The browser’s own notification, not the in-page one. The purpose is explained first, permission is asked only on an explicit action, and a refusal is stated plainly.',
  antdComponent: 'notification (Ant Design X)',
  category: 'AI conversation',
  sourceUrl: 'https://x.ant.design/components/notification',
  whenToUse: [
    'When something finishes while the tab is in the background and the result cannot wait for a return visit.',
    'Only after the person has asked for it. A permission prompt on arrival is refused far more often than it is granted.',
    'Use the in-page GenUX Notification for anything that happens while the person is looking at the page.',
  ],
  examples: [
    {
      id: 'permission',
      title: 'Ask before notifying',
      description:
        'Nothing is requested on mount. The purpose is stated, permission is asked only when the action is pressed, and a blocked permission says that only the browser settings can change it.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXXProvider from '../src/react/GenUXXProvider';
import GenUXSystemNotification from '../src/react/GenUXSystemNotification';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-folder.css';

export default function Example() {
  const { t } = useI18n();
  const [sent, setSent] = useState(0);

  return (
    <GenUXProvider appearance="docs">
      <GenUXXProvider>
        <div className="genux-system-notification-example">
          <GenUXSystemNotification
            label={t('Review notifications')}
            purpose={t(
              'A system notification can tell you a review finished while this tab is in the background.',
            )}
            sample={{
              title: t('Review finished'),
              body: t('Two sections are ready for a decision.'),
              tag: 'genux-docs-sample',
            }}
            onOpened={() => setSent((count) => count + 1)}
          />
          <p>
            {sent
              ? t('Sample notifications handed to the browser: {count}', { count: sent })
              : t('No sample notification has been sent from this page.')}
          </p>
        </div>
      </GenUXXProvider>
    </GenUXProvider>
  );
}`,
    },
  ],
  apiDescription:
    'GenUXSystemNotification wraps the Ant Design X notification helper around the browser Notification API. It owns the permission flow and its explanation; the host owns what a notification says and when one is worth sending.',
  api: [
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Names the group of permission controls.',
    },
    {
      property: 'purpose',
      type: 'string',
      defaultValue: 'Required',
      description:
        'Why a system notification helps here, shown before anything is requested. A prompt without a stated reason is the main cause of a permanent refusal.',
    },
    {
      property: 'sample',
      type: '{ title: string; body: string; tag?: string }',
      defaultValue: 'Required',
      description:
        'What a notification says. A tag replaces the earlier notification carrying the same tag instead of stacking copies.',
    },
    {
      property: 'onOpened',
      type: '() => void',
      defaultValue: 'undefined',
      description:
        'Called after a notification has been handed to the browser. Delivery itself belongs to the operating system and is never claimed here.',
    },
  ],
  nativeApi: [
    {
      property: 'notification.requestPermission',
      type: '() => Promise<NotificationPermission>',
      defaultValue: 'Called on the action only',
      description:
        'Native permission request. It runs inside the press handler, because a browser only shows the prompt for a user gesture.',
    },
    {
      property: 'notification.open',
      type: '(args: XNotificationOpenArgs) => void',
      defaultValue: 'Called when granted',
      description:
        'Native notification with a title, a body and a tag. It is called only while permission is granted.',
    },
    {
      property: 'notification.permission',
      type: 'NotificationPermission',
      defaultValue: 'Read after mount',
      description:
        'The current browser permission. GenUX reads it after mount so a server render and the first paint agree.',
    },
    {
      property: 'notification.close',
      type: '(tags?: string[]) => void',
      defaultValue: 'Not used here',
      description:
        'Native closing by tag. These examples send a single tagged sample and leave closing to the operating system.',
    },
  ],
  accessibility: [
    'The permission state is text, not an icon: not requested, allowed, blocked or unsupported are all stated in a sentence.',
    'The action appears only when it can do something. A blocked permission offers no button that would silently fail.',
    'Every state change is announced politely, including the moment the browser prompt is waiting for an answer.',
    'A browser without notification support says so rather than showing a control that does nothing.',
  ],
  notes: [
    'This is the browser notification, which is different from the in-page GenUX Notification; the two are separate pages for that reason.',
    'Pressing the action opens a real browser prompt and, once allowed, a real system notification. Nothing is sent anywhere.',
    'A page cannot ask twice. Once a person blocks notifications, only the browser settings can allow them again, and the component says so instead of retrying.',
  ],
};
