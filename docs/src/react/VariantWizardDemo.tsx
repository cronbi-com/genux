import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXVariantWizard from './GenUXVariantWizard';
import GenUXProvider from './GenUXProvider';
import type { GenUXVariantAxis } from './GenUXVariantWizard';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [axes, setAxes] = useState<GenUXVariantAxis[]>([
    { attributeId: 'color', optionIds: ['red', 'blue'] },
  ]);
  const [round, setRound] = useState(0);
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <GenUXVariantWizard
        key={round}
        initialAxes={axes}
        maxCombinations={12}
        onCancel={() => setRound(round + 1)}
        onApply={next => {
          setAxes(next);
          setRound(round + 1);
        }}
        attributes={[
          {
            id: 'color',
            label: t('Color'),
            options: [
              { id: 'red', label: t('Red') },
              { id: 'blue', label: t('Blue') },
              { id: 'green', label: t('Green') },
            ],
          },
          {
            id: 'size',
            label: t('Size'),
            options: ['S', 'M', 'L', 'XL', 'XXL'].map(label => ({ id: label, label })),
          },
        ]}
      />
      <p role="status">
        {t('Saved values: {names}', { names: axes.flatMap(axis => axis.optionIds).join(', ') })}
      </p>
    </GenUXFlex>
  );
}

export default function VariantWizardDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="variant-wizard-basic" title={t('From attributes to variants')}>
        <BasicExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
