import type { ComponentDoc } from './catalog';
export const connectionBarComponent: ComponentDoc = {
  slug: 'connection-bar',
  title: 'Connection bar',
  summary: 'Tell that the connection is lost, being restored or back.',
  antdComponent: 'Composition: Alert and Button',
  category: 'Feedback',
  sourceUrl: 'https://ant.design/components/alert/',
  whenToUse: [
    'Place one bar as the last element of the page.',
    'Measure the connection in the host and pass the result.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Lost, retrying and back',
      description: 'The button is locked while a retry runs, and the good news closes by itself.',
      code: `import { useState, useEffect } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXButton from '../src/react/GenUXButton';
import GenUXConnectionBar from '../src/react/GenUXConnectionBar';
import type { GenUXConnectionStatus } from '../src/react/GenUXConnectionBar';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-connection-bar.css';

export default function Example() {
  const { t } = useI18n();
  const [status, setStatus] = useState<GenUXConnectionStatus>('offline');
  useEffect(() => {
    if (status !== 'reconnecting') return;
    const timer = setTimeout(() => setStatus('restored'), 1200);
    return () => clearTimeout(timer);
  }, [status]);
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'never',
      title: 'Never synced',
      description: 'The bar says so when nothing has been saved yet.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXConnectionBar from '../src/react/GenUXConnectionBar';
import '../src/styles/genux-flex.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-connection-bar.css';

export default function Example() {
  return (
    <GenUXProvider appearance="docs">
      <GenUXConnectionBar status="offline" lastSync={null} onRetry={() => {}} />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'status',
      type: "'offline' | 'reconnecting' | 'restored'",
      defaultValue: 'Required',
      description: 'The state the host has measured.',
    },
    {
      property: 'lastSync',
      type: 'Date | null',
      defaultValue: 'undefined',
      description: 'Last successful sync. Null says that there was none.',
    },
    {
      property: 'retrying',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Locks the retry button.',
    },
    {
      property: 'onRetry',
      type: '() => void',
      defaultValue: 'Required',
      description: 'Asks the host to try again.',
    },
    {
      property: 'bottomOffset',
      type: 'number',
      defaultValue: '0',
      description: 'Height of a fixed bar below, in pixels.',
    },
  ],
  accessibility: ['The message is one status region, so every state is announced once.'],
  notes: [
    'The bar sticks to the lower edge and keeps its own room, so the last button of the page stays reachable.',
  ],
};
