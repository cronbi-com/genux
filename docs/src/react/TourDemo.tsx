import { useState, useRef } from 'react';
import GenUXTour from './GenUXTour';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  const detail = useRef<HTMLSpanElement>(null);
  function close() {
    setOpen(false);
    target.current?.focus();
  }
  return (
    <div className="genux-status-example">
      <GenUXButton ref={target} text={t('Start tour')} onClick={() => setOpen(true)} />
      <span ref={detail}>{t('Draft details')}</span>
      <GenUXTour
        open={open}
        placement={alt ? 'bottom' : 'top'}
        onClose={close}
        onFinish={close}
        steps={[
          {
            target: () => target.current!,
            title: t('Start tour'),
            description: t('Open this guide again here'),
          },
          {
            target: () => detail.current!,
            title: t('Draft details'),
            description: t('Only visible to you'),
          },
        ]}
      />
    </div>
  );
}
export default function TourDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Tour">
        <ExampleChoice
          label="Example mode"
          value={mode}
          onChange={setMode}
          options={[
            ['first', 'Above'],
            ['second', 'Below'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="tour-primary" title={t('Above')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="tour-alternate" title={t('Below')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
