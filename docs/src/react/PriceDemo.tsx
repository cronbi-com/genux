import { useI18n } from './useI18n';
import GenUXPrice from './GenUXPrice';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();

  return <GenUXPrice amount={1249.9} currency="TRY" unit={t('piece')} note={t('Tax included')} />;
}

function ReducedExample() {
  return <GenUXPrice size="large" amount={89.5} originalAmount={120} currency="USD" />;
}

function MissingExample() {
  const { t } = useI18n();

  return <GenUXPrice amount={null} currency="EUR" unit={t('piece')} />;
}

export default function PriceDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="price-basic" title={t('Price and unit')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="price-reduced" title={t('Reduced price')}>
        <ReducedExample />
      </ExamplePreview>
      <ExamplePreview id="price-missing" title={t('Missing price')}>
        <MissingExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
