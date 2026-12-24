import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import GenUXTiny from './GenUXTiny';
import { GenUXCard } from './cards/GenUXCard';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function TinyDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mini, setMini] = useState<'line' | 'area' | 'column'>('line');
  const [tableMode, setTableMode] = useState<'collapse' | 'always'>('collapse');
  const [progress, setProgress] = useState<number | null>(76);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Tiny">
        <ExampleChoice
          label="Recent visits chart"
          value={mini}
          onChange={setMini}
          options={[
            ['line', 'Line'],
            ['area', 'Area'],
            ['column', 'Columns'],
          ]}
        />
        <ExampleChoice
          label="Data table"
          value={tableMode}
          onChange={setTableMode}
          options={[
            ['collapse', 'Collapsible'],
            ['always', 'Always visible'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="tiny-line" title={t('Recent visits')}>
        <div className="genux-line-example">
          <div className="genux-tiny-example">
            <GenUXCard title={t('Store summary')} density="compact" outlined>
              <GenUXTiny
                collapsibleTable={tableMode === 'collapse'}
                title={t('Recent visits')}
                description={t('Friday has no reading yet.')}
                variant={mini}
                categoryLabel={t('Day')}
                categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
                series={{ id: 'total', label: t('Visits'), values: [160, 192, 144, 228, null] }}
              />
            </GenUXCard>
          </div>
        </div>
      </ExamplePreview>
      <ExamplePreview id="tiny-area" title={t('Daily shipments')}>
        <div className="genux-line-example">
          <div className="genux-tiny-example">
            <GenUXCard title={t('Store summary')} density="compact" outlined>
              <GenUXTiny
                collapsibleTable={tableMode === 'collapse'}
                title={t('Daily shipments')}
                description={t('Shipment volume rose after Tuesday.')}
                variant="area"
                categoryLabel={t('Day')}
                categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
                series={{ id: 'total', label: t('Shipments'), values: [24, 16, 22, 35, 48] }}
              />
            </GenUXCard>
          </div>
        </div>
      </ExamplePreview>
      <ExamplePreview id="tiny-column" title={t('New customers')}>
        <div className="genux-line-example">
          <div className="genux-tiny-example">
            <GenUXCard title={t('Store summary')} density="compact" outlined>
              <GenUXTiny
                collapsibleTable={tableMode === 'collapse'}
                title={t('New customers')}
                description={t('The most customers joined on Wednesday.')}
                variant="column"
                categoryLabel={t('Day')}
                categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
                series={{ id: 'total', label: t('Customers'), values: [28, 35, 58, 33, 46] }}
              />
            </GenUXCard>
          </div>
        </div>
      </ExamplePreview>
      <ExamplePreview id="tiny-progress" title={t('Packing progress')}>
        <div className="genux-line-example">
          <div className="genux-tiny-example">
            <GenUXCard title={t('Store summary')} density="compact" outlined>
              <GenUXTiny
                collapsibleTable={tableMode === 'collapse'}
                title={t('Packing progress')}
                description={
                  progress === null
                    ? t('Packing data has not arrived.')
                    : progress === 0
                      ? t('Packing has not started.')
                      : t('76% of the orders are packed.')
                }
                variant="progress"
                categoryLabel={t('Day')}
                categories={progress === null ? [] : [t('Today')]}
                series={{
                  id: 'total',
                  label: t('Packed (%)'),
                  values: progress === null ? [] : [progress],
                }}
              />
            </GenUXCard>
          </div>
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(
              progress === null
                ? 'Load progress'
                : progress === 0
                  ? 'Clear values'
                  : 'Reset progress',
            )}
            onClick={() => setProgress(progress === null ? 76 : progress === 0 ? null : 0)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
