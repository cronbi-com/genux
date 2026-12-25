import { notification as xNotification } from '@ant-design/x';
import { useEffect, useId, useState } from 'react';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';

export type GenUXSystemPermission = 'unsupported' | 'default' | 'granted' | 'denied';

export type GenUXSystemNotificationProps = {
  /** Visible purpose of the group of controls. */
  label: string;
  /** Why a system notification helps here. Shown before anything is requested. */
  purpose: string;
  /** The message a sample notification carries. */
  sample: { title: string; body: string; tag?: string };
  /** Called after a sample notification has been handed to the browser. */
  onOpened?: () => void;
};

const read = (): GenUXSystemPermission =>
  typeof window === 'undefined' || !('Notification' in window)
    ? 'unsupported'
    : (window.Notification.permission as GenUXSystemPermission);

/**
 * The browser's own notification, which is different from the in-page GenUX Notification. Nothing
 * is ever requested on mount: the purpose is explained first, permission is asked only on an
 * explicit action, and a refusal is stated plainly because a page cannot ask a second time.
 */
export default function GenUXSystemNotification({
  label,
  purpose,
  sample,
  onOpened,
}: GenUXSystemNotificationProps) {
  const { t } = useI18n();
  const id = useId();
  // The permission is read after mount, so the server and the first paint agree.
  const [permission, setPermission] = useState<GenUXSystemPermission>('unsupported');
  const [asking, setAsking] = useState(false);
  useEffect(() => setPermission(read()), []);

  const state =
    permission === 'unsupported'
      ? t('This browser does not offer system notifications.')
      : permission === 'granted'
        ? t('System notifications are allowed.')
        : permission === 'denied'
          ? t('System notifications are blocked. Only the browser settings can allow them again.')
          : t('System notifications have not been requested yet.');

  return (
    <div className="genux-system-notification" role="group" aria-label={label}>
      <p>{purpose}</p>
      <p id={id} role="status" aria-live="polite" aria-atomic="true">
        {asking ? t('Waiting for your answer in the browser prompt.') : state}
      </p>
      {permission === 'default' && (
        <GenUXButton
          htmlType="button"
          fill="outline"
          text={t('Allow system notifications')}
          disabled={asking}
          aria-describedby={id}
          onClick={async () => {
            setAsking(true);
            try {
              const result = await xNotification.requestPermission();
              setPermission(result as GenUXSystemPermission);
            } catch {
              // A browser that refuses to ask leaves the state as it was.
              setPermission(read());
            } finally {
              setAsking(false);
            }
          }}
        />
      )}
      {permission === 'granted' && (
        <GenUXButton
          htmlType="button"
          fill="outline"
          text={t('Send a sample notification')}
          aria-describedby={id}
          onClick={() => {
            xNotification.open({
              title: sample.title,
              body: sample.body,
              // One tag replaces its own earlier notification instead of stacking copies.
              tag: sample.tag,
            });
            onOpened?.();
          }}
        />
      )}
    </div>
  );
}
