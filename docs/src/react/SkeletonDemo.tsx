import GenUXSkeleton from './GenUXSkeleton';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  return (
    <div className="genux-status-example">
      <GenUXSkeleton loading={!alt} paragraph={{ rows: 3 }} avatar>
        <p>{t('Draft details')}</p>
      </GenUXSkeleton>
    </div>
  );
}
export default function SkeletonDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Skeleton">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Loading'],
            ['second', 'Ready'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="skeleton-primary" title={t('Loading')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="skeleton-alternate" title={t('Ready')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
