import type { ReactNode } from 'react';
import { GenUXCard } from './cards/GenUXCard';
import GenUXButton from './GenUXButton';
import { GenUXSelect } from './GenUXControls';
import { GenUXAlert } from './GenUXFeedback';
import GenUXIconButton from './GenUXIconButton';
import GenUXTabs from './GenUXTabs';
import { useI18n } from './useI18n';

export type GenUXNotificationChannel = 'email' | 'sms' | 'push' | 'in-app';
export type GenUXNotificationPreviewProps = {
  /** Safe, ready content. Raw email HTML belongs in the host's own sandboxed frame. */
  channels: readonly Readonly<{ id: GenUXNotificationChannel; content: ReactNode }>[];
  channel: string;
  /** The languages the preview offers, each named in its own language. */
  locales: readonly Readonly<{ id: string; label: string }>[];
  /** The language being edited. */
  editingLocale: string;
  previewLocale: string;
  onChannelChange: (channel: GenUXNotificationChannel) => void;
  onPreviewLocaleChange: (locale: string) => void;
  onFullscreen?: () => void;
};

/** One message in the frame of each channel, with a warning when the languages differ. */
export default function GenUXNotificationPreview({
  channels,
  channel,
  locales,
  editingLocale,
  previewLocale,
  onChannelChange,
  onPreviewLocaleChange,
  onFullscreen,
}: GenUXNotificationPreviewProps) {
  const { t } = useI18n();
  const names: Record<GenUXNotificationChannel, string> = {
    email: t('Email'),
    sms: t('SMS'),
    push: t('Push notification'),
    'in-app': t('In the app'),
  };
  const nameOf = (id: string) => locales.find(item => item.id === id)?.label ?? id;
  return (
    <GenUXCard
      className="genux-notification-preview"
      title={t('Message preview')}
      header={
        <>
          <GenUXSelect
            aria-label={t('Preview language')}
            value={previewLocale}
            onChange={onPreviewLocaleChange}
            options={locales.map(item => ({ value: item.id, label: item.label }))}
          />
          {onFullscreen && (
            <GenUXIconButton
              icon="arrows-out-simple"
              fill="outline"
              aria-label={t('Open full screen')}
              onClick={() => onFullscreen()}
            />
          )}
        </>
      }
    >
      {previewLocale !== editingLocale && (
        <GenUXAlert
          status="warning"
          title={t('You are editing {editing} but previewing {preview}.', {
            editing: nameOf(editingLocale),
            preview: nameOf(previewLocale),
          })}
          action={
            <GenUXButton
              size="sm"
              fill="outline"
              text={t('Back to the edited language')}
              onClick={() => onPreviewLocaleChange(editingLocale)}
            />
          }
        />
      )}
      <GenUXTabs
        label={t('Channels')}
        activeKey={channel}
        onChange={key => onChannelChange(key as GenUXNotificationChannel)}
        items={channels.map(item => ({
          key: item.id,
          label: names[item.id],
          children: (
            <div className="genux-notification-frame" data-channel={item.id} lang={previewLocale}>
              {item.content}
            </div>
          ),
        }))}
      />
    </GenUXCard>
  );
}
