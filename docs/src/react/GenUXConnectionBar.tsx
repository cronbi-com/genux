import { useEffect, useState, type CSSProperties } from 'react';
import { formatWhen } from '../data/commerce-format';
import GenUXButton from './GenUXButton';
import { GenUXAlert } from './GenUXFeedback';
import { useI18n } from './useI18n';

export type GenUXConnectionStatus = 'offline' | 'reconnecting' | 'restored';
export type GenUXConnectionBarProps = {
  /** Measured by the host; the component never tests the connection. */
  status: GenUXConnectionStatus;
  /** Null says that nothing has been synced yet. Leave it out to say nothing about it. */
  lastSync?: Date | null;
  retrying?: boolean;
  onRetry: () => void;
  /** Height of a fixed bar below, in pixels. */
  bottomOffset?: number;
};

const restoredFor = 4000;

/** One strip at the end of the page. It sticks to the lower edge and keeps its own room. */
export default function GenUXConnectionBar({
  status,
  lastSync,
  retrying = false,
  onRetry,
  bottomOffset = 0,
}: GenUXConnectionBarProps) {
  const { t, locale } = useI18n();
  const [seen, setSeen] = useState(status);
  const [closed, setClosed] = useState(false);
  if (seen !== status) {
    setSeen(status);
    setClosed(false);
  }
  useEffect(() => {
    if (status !== 'restored') return;
    const timer = setTimeout(() => setClosed(true), restoredFor);
    return () => clearTimeout(timer);
  }, [status]);
  // Server and first client render agree on UTC; the reader's own zone follows.
  const [local, setLocal] = useState(false);
  useEffect(() => setLocal(true), []);
  const synced = formatWhen(lastSync, locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
    ...(local ? {} : { timeZone: 'UTC' }),
  });
  const texts = {
    offline: t('You are offline'),
    reconnecting: t('Connecting again'),
    restored: t('You are back online'),
  };
  if (status === 'restored' && closed) return null;
  return (
    <div
      className="genux-connection-bar"
      style={{ '--connection-offset': `${bottomOffset}px` } as CSSProperties}
    >
      <GenUXAlert
        status={status === 'restored' ? 'success' : 'warning'}
        title={texts[status]}
        description={
          status === 'restored' || lastSync === undefined
            ? undefined
            : synced
              ? t('Last synced: {time}', { time: synced })
              : t('Nothing has been synced yet.')
        }
        action={
          status !== 'restored' && (
            <GenUXButton
              size="sm"
              fill="outline"
              text={retrying ? t('Trying again') : t('Try again')}
              disabled={retrying}
              onClick={() => onRetry()}
            />
          )
        }
      />
    </div>
  );
}
