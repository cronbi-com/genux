import { useState, useRef } from 'react';
import GenUXPopover from './GenUXPopover';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  return (
    <div className="genux-status-example">
      <GenUXPopover
        open={open}
        onOpenChange={setOpen}
        placement={alt ? 'bottom' : 'top'}
        title={t('Draft details')}
        content={
          <div>
            <p>{t('Only visible to you')}</p>
            <GenUXButton
              fill="text"
              text={t('Close')}
              onClick={() => {
                setOpen(false);
                target.current?.focus();
              }}
            />
          </div>
        }
      >
        <GenUXButton ref={target} text={t('Draft details')} aria-expanded={open} />
      </GenUXPopover>
    </div>
  );
}
export default function PopoverDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Popover">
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
      <ExamplePreview id="popover-primary" title={t('Above')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="popover-alternate" title={t('Below')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
