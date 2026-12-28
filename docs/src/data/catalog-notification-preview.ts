import type { ComponentDoc } from './catalog';
export const notificationPreviewComponent: ComponentDoc = {
  slug: 'notification-preview',
  title: 'Notification preview',
  summary: 'Preview one message in the frame of every channel.',
  antdComponent: 'Composition: Card, Tabs, Select and Alert',
  category: 'Content',
  sourceUrl: 'https://ant.design/components/tabs/',
  whenToUse: [
    'Check a template for email, SMS and push before it is sent.',
    'Pass content that is already safe; the component never writes raw HTML.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Channels and languages',
      description:
        'A warning appears while the preview shows another language than the one being edited.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXNotificationPreview from '../src/react/GenUXNotificationPreview';
import '../src/styles/genux-card.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-badge.css';
import '../src/styles/genux-tabs.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-message-view.css';

export default function Example() {
  const [channel, setChannel] = useState('email');
  const [preview, setPreview] = useState('tr');
  const text =
    preview === 'tr'
      ? { title: 'Siparişiniz yola çıktı', body: 'Merhaba Deniz, siparişiniz kargoya verildi.' }
      : { title: 'Your order is on its way', body: 'Hello Deniz, your order has been shipped.' };
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'channels',
      type: '{ id: Channel; content: ReactNode }[]',
      defaultValue: 'Required',
      description: 'The channels in use: email, sms, push or in-app.',
    },
    {
      property: 'channel',
      type: 'string',
      defaultValue: 'Required',
      description: 'The open channel.',
    },
    {
      property: 'locales',
      type: '{ id: string; label: string }[]',
      defaultValue: 'Required',
      description: 'Languages of the preview, each named in its own language.',
    },
    {
      property: 'editingLocale',
      type: 'string',
      defaultValue: 'Required',
      description: 'The language being edited.',
    },
    {
      property: 'previewLocale',
      type: 'string',
      defaultValue: 'Required',
      description: 'The language of the preview.',
    },
    {
      property: 'onChannelChange',
      type: '(channel) => void',
      defaultValue: 'Required',
      description: 'Reports the chosen channel.',
    },
    {
      property: 'onPreviewLocaleChange',
      type: '(locale: string) => void',
      defaultValue: 'Required',
      description: 'Reports the chosen preview language.',
    },
    {
      property: 'onFullscreen',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Shows the full screen button; the host opens the larger view.',
    },
  ],
  accessibility: [
    'The content carries its own language, so a screen reader pronounces it correctly.',
  ],
  notes: ['Show raw email HTML only inside a sandboxed frame that the host provides.'],
};
