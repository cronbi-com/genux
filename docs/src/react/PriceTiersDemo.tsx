import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXPriceTiers from './GenUXPriceTiers';
import GenUXInputNumber from './GenUXInputNumber';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function ChoiceExample() {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(60);
  const tiers = [
    { id: 'a', minQty: 10, maxQty: 49, price: 42 },
    { id: 'b', minQty: 50, maxQty: 199, price: 38.5, originalPrice: 42 },
    { id: 'c', minQty: 200, price: 34.9, originalPrice: 42 },
  ];
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <GenUXPriceTiers
        currency="TRY"
        tiers={tiers}
        quantity={quantity}
        onSelect={id => setQuantity(tiers.find(tier => tier.id === id)?.minQty ?? quantity)}
      />
      <label>
        {t('Quantity')}{' '}
        <GenUXInputNumber<number>
          value={quantity}
          min={0}
          onChange={next => setQuantity(next ?? 0)}
        />
      </label>
    </GenUXFlex>
  );
}

function PlainExample() {
  const { t } = useI18n();

  return (
    <GenUXPriceTiers
      currency="USD"
      quantity={200}
      tiers={[
        { id: 'a', minQty: 1, maxQty: 199, price: 2.4, note: t('Tax included') },
        { id: 'b', minQty: 200, price: 1.95, note: t('Tax included') },
      ]}
    />
  );
}

export default function PriceTiersDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="price-tiers-choice" title={t('Choose a tier')}>
        <ChoiceExample />
      </ExamplePreview>
      <ExamplePreview id="price-tiers-plain" title={t('Plain information')}>
        <PlainExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
