import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import { XProvider } from './conversation-x.js';
import GenUXProvider from './GenUXProvider';
import GenUXButton from './GenUXButton';
import GenUXSources from './GenUXSources';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function SourcesDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [details, setDetails] = useState<'show' | 'hide'>('show');
  const [target, setTarget] = useState<'current' | 'new'>('current');
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(true);
  const records = [
    { key: 'order', title: t('Order summary'), description: t('GX-284 · Ready for pickup') },
    { key: 'branch', title: t('Branch register'), description: t('Moda · Open until 18:00') },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <XProvider>
        <ExampleSettings title="Sources">
          <ExampleChoice
            label="Source descriptions"
            value={details}
            onChange={setDetails}
            options={[
              ['show', 'Visible'],
              ['hide', 'Hidden'],
            ]}
          />
          <ExampleChoice
            label="Open references in"
            value={target}
            onChange={setTarget}
            options={[
              ['current', 'Current tab'],
              ['new', 'New tab'],
            ]}
          />
        </ExampleSettings>
        <ExamplePreview id="sources-references" title={t('Reference links')}>
          <div className="genux-conversation-example">
            <GenUXSources
              showDescriptions={details === 'show'}
              newTab={target === 'new'}
              defaultExpanded
              label={t('Component guides')}
              items={[
                {
                  key: 'bubble',
                  title: 'Ant Design X · Bubble',
                  url: 'https://x.ant.design/components/bubble/',
                  description: t('Message layout and streaming options.'),
                },
                {
                  key: 'sources',
                  title: 'Ant Design X · Sources',
                  url: 'https://x.ant.design/components/sources/',
                  description: t('Reference titles, links and expansion.'),
                },
              ]}
            />
          </div>
        </ExamplePreview>
        <ExamplePreview id="sources-records" title={t('Local records')}>
          <div className="genux-conversation-example">
            <GenUXSources
              showDescriptions={details === 'show'}
              label={t('Order records')}
              expanded={open}
              onExpand={setOpen}
              items={records}
            />
            <small>{t('These sample records have no public link.')}</small>
          </div>
        </ExamplePreview>
        <ExamplePreview id="sources-empty" title={t('Missing references')}>
          <div className="genux-conversation-example">
            <GenUXSources
              showDescriptions={details === 'show'}
              label={t('Order records')}
              defaultExpanded
              items={show ? records : []}
            />
            <GenUXButton
              fill="outline"
              size="sm"
              text={t(show ? 'Clear records' : 'Load records')}
              onClick={() => setShow(!show)}
            />
          </div>
        </ExamplePreview>
      </XProvider>
    </GenUXProvider>
  );
}
