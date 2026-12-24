import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import { XProvider } from './conversation-x.js';
import GenUXProvider from './GenUXProvider';
import GenUXButton from './GenUXButton';
import GenUXThoughtChain from './GenUXThoughtChain';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function ThoughtChainDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [line, setLine] = useState<'solid' | 'dashed' | 'none'>('solid');
  const [expansion, setExpansion] = useState<'order' | 'all' | 'none'>('order');
  const [done, setDone] = useState(false);
  const [retried, setRetried] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <XProvider>
        <ExampleSettings title="ThoughtChain">
          <ExampleChoice
            label="Step connector"
            value={line}
            onChange={setLine}
            options={[
              ['solid', 'Solid line'],
              ['dashed', 'Dashed line'],
              ['none', 'No line'],
            ]}
          />
          <ExampleChoice
            label="Order check details"
            value={expansion}
            onChange={setExpansion}
            options={[
              ['order', 'Order only'],
              ['all', 'All checks'],
              ['none', 'Closed'],
            ]}
          />
        </ExampleSettings>
        <ExamplePreview id="thought-chain-progress" title={t('Order checks')}>
          <div className="genux-conversation-example">
            <GenUXThoughtChain
              line={line === 'none' ? false : line}
              label={t('Order checks')}
              key={expansion}
              defaultExpandedKeys={
                expansion === 'order'
                  ? ['order']
                  : expansion === 'all'
                    ? ['order', 'branch', 'ticket']
                    : []
              }
              items={[
                {
                  key: 'order',
                  title: t('Match order number'),
                  status: 'success',
                  detail: t('Order GX-284 found.'),
                },
                {
                  key: 'branch',
                  title: t('Check pickup point'),
                  status: done ? 'success' : 'loading',
                  detail: t(done ? 'Moda branch · Counter 2' : 'Looking up the branch register.'),
                },
                {
                  key: 'ticket',
                  title: t('Prepare pickup slip'),
                  status: done ? 'success' : 'waiting',
                  detail: t(done ? 'Pickup slip ready.' : 'Waiting for the pickup point.'),
                },
              ]}
            />
            <GenUXButton
              fill="outline"
              size="sm"
              text={t(done ? 'Reset checks' : 'Complete checks')}
              onClick={() => setDone(!done)}
            />
          </div>
        </ExamplePreview>
        <ExamplePreview id="thought-chain-retry" title={t('Retry a failed check')}>
          <div className="genux-conversation-example">
            <GenUXThoughtChain
              line={line === 'none' ? false : line}
              label={t('Inventory review')}
              expandedKeys={expanded}
              onExpand={setExpanded}
              items={[
                {
                  key: 'stock',
                  title: t('Check stock'),
                  status: retried ? 'success' : 'error',
                  detail: t(retried ? 'Two units reserved.' : 'Inventory record unavailable.'),
                },
              ]}
            />
            <GenUXButton
              fill="outline"
              size="sm"
              text={t(retried ? 'Reset example' : 'Retry check')}
              onClick={() => setRetried(!retried)}
            />
          </div>
        </ExamplePreview>
        <ExamplePreview id="thought-chain-cancel" title={t('Stop a check')}>
          <div className="genux-conversation-example">
            <GenUXThoughtChain
              line={line === 'none' ? false : line}
              label={t('Delivery check')}
              items={[
                {
                  key: 'delivery',
                  title: t('Confirm delivery window'),
                  status: stopped ? 'abort' : 'loading',
                  detail: t(stopped ? 'No delivery was booked.' : 'Checking available time slots.'),
                },
              ]}
            />
            <GenUXButton
              fill="outline"
              size="sm"
              text={t(stopped ? 'Restart check' : 'Stop check')}
              onClick={() => setStopped(!stopped)}
            />
          </div>
        </ExamplePreview>
      </XProvider>
    </GenUXProvider>
  );
}
