import { useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXOrderPanel from './GenUXOrderPanel';
import GenUXPrice from './GenUXPrice';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(5);
  const [orders, setOrders] = useState(0);
  const add = () =>
    new Promise<void>(done =>
      setTimeout(() => {
        setOrders(count => count + 1);
        done();
      }, 900),
    );
  return (
    <GenUXFlex orientation="vertical" gap="md" align="stretch">
      <GenUXOrderPanel
        price={<GenUXPrice size="large" amount={38.5} currency="TRY" unit={t('piece')} />}
        quantity={quantity}
        min={10}
        max={500}
        step={5}
        onQuantityChange={setQuantity}
        shipping={<p>{t('Ships within two working days')}</p>}
        onAddToCart={add}
        secondaryAction={<GenUXButton width="full" fill="outline" text={t('Ask the seller')} />}
      />
      <p role="status">{orders > 0 && t('Added to the cart: {count}', { count: orders })}</p>
    </GenUXFlex>
  );
}

function SoldoutExample() {
  return (
    <GenUXOrderPanel
      price={<GenUXPrice size="large" amount={38.5} currency="TRY" />}
      quantity={10}
      min={10}
      max={0}
      onQuantityChange={() => {}}
      onAddToCart={() => {}}
    />
  );
}

export default function OrderPanelDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="order-panel-basic" title={t('Smallest, largest and pending')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="order-panel-soldout" title={t('Not available')}>
        <SoldoutExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
