import { useState } from 'react';
import GenUXNotificationPreview from './GenUXNotificationPreview';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const [channel, setChannel] = useState('email');
  const [preview, setPreview] = useState('tr');
  const text =
    preview === 'tr'
      ? { title: 'Siparişiniz yola çıktı', body: 'Merhaba Deniz, siparişiniz kargoya verildi.' }
      : { title: 'Your order is on its way', body: 'Hello Deniz, your order has been shipped.' };
  return (
    <GenUXNotificationPreview
      channel={channel}
      onChannelChange={setChannel}
      editingLocale="en"
      previewLocale={preview}
      onPreviewLocaleChange={setPreview}
      locales={[
        { id: 'en', label: 'English' },
        { id: 'tr', label: 'Türkçe' },
      ]}
      channels={[
        {
          id: 'email',
          content: (
            <>
              <strong>{text.title}</strong>
              <p>{text.body}</p>
            </>
          ),
        },
        { id: 'sms', content: text.body },
        {
          id: 'push',
          content: (
            <>
              <strong>{text.title}</strong>
              <p>{text.body}</p>
            </>
          ),
        },
      ]}
    />
  );
}

export default function NotificationPreviewDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="notification-preview-basic" title={t('Channels and languages')}>
        <BasicExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
