import GenUXTooltip from './GenUXTooltip';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import { useState } from 'react';
import ExamplePreview from './ExamplePreview';
import { ExampleSettings, ExampleChoice } from './ExampleSettings';
function Sample({ alt }: { alt: boolean }) {
  const { t } = useI18n();
  const [saved, setSaved] = useState(false);
  return (
    <div className="genux-status-example">
      <GenUXTooltip title={t('Mark this draft for review')} placement={alt ? 'bottom' : 'top'}>
        <GenUXButton
          text={saved ? t('Marked for review') : t('Mark for review')}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        />
      </GenUXTooltip>
    </div>
  );
}
export default function TooltipDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'first' | 'second'>('first');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExampleSettings title="Tooltip">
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
      <ExamplePreview id="tooltip-primary" title={t('Above')}>
        <Sample alt={mode === 'second'} />
      </ExamplePreview>
      <ExamplePreview id="tooltip-alternate" title={t('Below')}>
        <Sample alt={true} />
      </ExamplePreview>
    </GenUXProvider>
  );
}
