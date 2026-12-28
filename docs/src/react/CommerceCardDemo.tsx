import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXCommerceCard from './GenUXCommerceCard';
import GenUXPrice from './GenUXPrice';
import GenUXButton from './GenUXButton';
import GenUXPill from './GenUXPill';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function ProductExample() {
  const { t } = useI18n();
  const [shown, setShown] = useState(true);
  return shown ? (
    <GenUXCommerceCard
      kind="product"
      title={t('Steel water bottle, 750 ml')}
      image={{ src: '/selection/coast.svg', alt: '' }}
      price={<GenUXPrice size="small" amount={189.9} currency="TRY" unit={t('piece')} />}
      href="#commerce-card"
      onRemove={() => setShown(false)}
    />
  ) : (
    <GenUXButton fill="outline" text={t('Pin the product again')} onClick={() => setShown(true)} />
  );
}

function OrderExample() {
  const { t } = useI18n();

  return (
    <GenUXCommerceCard
      kind="order"
      title={t('Order {number}', { number: '10428' })}
      status={<GenUXPill>{t('On the way')}</GenUXPill>}
      meta={t('3 items')}
    />
  );
}

export default function CommerceCardDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="commerce-card-product" title={t('Product with an action')}>
        <ProductExample />
      </ExamplePreview>
      <ExamplePreview id="commerce-card-order" title={t('Order with a status')}>
        <OrderExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
