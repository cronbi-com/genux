import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXXProvider from './GenUXXProvider';
import GenUXSystemNotification from './GenUXSystemNotification';
import { useI18n } from './useI18n';

export default function SystemNotificationDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [sent, setSent] = useState(0);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <GenUXXProvider>
        <ExamplePreview id="system-notification-permission" title={t('Ask before notifying')}>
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
              onOpened={() => setSent(count => count + 1)}
            />
            <p>
              {sent
                ? t('Sample notifications handed to the browser: {count}', { count: sent })
                : t('No sample notification has been sent from this page.')}
            </p>
          </div>
        </ExamplePreview>
      </GenUXXProvider>
    </GenUXProvider>
  );
}
