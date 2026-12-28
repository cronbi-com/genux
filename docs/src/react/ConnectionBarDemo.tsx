import { useState, useEffect } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXButton from './GenUXButton';
import GenUXConnectionBar from './GenUXConnectionBar';
import GenUXProvider from './GenUXProvider';
import type { GenUXConnectionStatus } from './GenUXConnectionBar';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [status, setStatus] = useState<GenUXConnectionStatus>('offline');
  useEffect(() => {
    if (status !== 'reconnecting') return;
    const timer = setTimeout(() => setStatus('restored'), 1200);
    return () => clearTimeout(timer);
  }, [status]);
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <div>
        <GenUXButton
          size="sm"
          fill="outline"
          text={t('Lose the connection')}
          disabled={status !== 'restored'}
          onClick={() => setStatus('offline')}
        />
      </div>
      <GenUXConnectionBar
        status={status}
        retrying={status === 'reconnecting'}
        lastSync={new Date('2027-03-10T09:30:00Z')}
        onRetry={() => setStatus('reconnecting')}
      />
    </GenUXFlex>
  );
}

function NeverExample() {
  return <GenUXConnectionBar status="offline" lastSync={null} onRetry={() => {}} />;
}

export default function ConnectionBarDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="connection-bar-basic" title={t('Lost, retrying and back')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="connection-bar-never" title={t('Never synced')}>
        <NeverExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
