import type { ComponentDoc } from './catalog';
export const variantWizardComponent: ComponentDoc = {
  slug: 'variant-wizard',
  title: 'Variant wizard',
  summary: 'Build color and size combinations in four steps.',
  antdComponent: 'Composition: Steps and Select',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/steps/',
  whenToUse: [
    'Use it when a seller adds many variants at once.',
    'Create the variants in the host after Apply.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'From attributes to variants',
      description: 'Going back keeps every choice, and deleted variants are told before Apply.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXVariantWizard from '../src/react/GenUXVariantWizard';
import type { GenUXVariantAxis } from '../src/react/GenUXVariantWizard';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-steps.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-variant-wizard.css';

export default function Example() {
  const { t } = useI18n();
  const [axes, setAxes] = useState<GenUXVariantAxis[]>([
    { attributeId: 'color', optionIds: ['red', 'blue'] },
  ]);
  const [round, setRound] = useState(0);
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'attributes',
      type: '{ id; label; options }[]',
      defaultValue: 'Required',
      description: 'Attributes and the values each one offers.',
    },
    {
      property: 'initialAxes',
      type: '{ attributeId; optionIds }[]',
      defaultValue: '[]',
      description: 'The variants the product has now.',
    },
    {
      property: 'maxCombinations',
      type: 'number',
      defaultValue: '100',
      description: 'Above this the wizard stops and says why.',
    },
    {
      property: 'onApply',
      type: '(axes) => void',
      defaultValue: 'Required',
      description: 'Reports the chosen attributes and values.',
    },
    {
      property: 'onCancel',
      type: '() => void',
      defaultValue: 'Required',
      description: 'Runs from Cancel.',
    },
  ],
  accessibility: ['Every step moves the focus to its heading, and the live count is a status.'],
  notes: [
    'The combinations are a plain list, because nothing is edited here. buildCombinations is a pure function in docs/src/data/variant-combinations.ts.',
  ],
};
