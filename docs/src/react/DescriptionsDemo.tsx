import { useState } from 'react';
import GenUXDescriptions from './GenUXDescriptions';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function DescriptionsDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [showNote, setShowNote] = useState(false);
  const [bordered, setBordered] = useState(true);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="descriptions-order" title={t('Order summary')}>
        <div className="genux-descriptions-example">
          <GenUXDescriptions
            title={t('Order summary')}
            items={[
              { key: 'order', label: t('Order number'), children: 'GX-2026-00482' },
              { key: 'date', label: t('Order date'), children: t('18 December 2026') },
              { key: 'state', label: t('Payment status'), children: t('Payment received') },
              { key: 'recipient', label: t('Recipient'), children: 'Deniz Kaya' },
              {
                key: 'address',
                label: t('Delivery address'),
                children: 'Moda, Kadıköy · İstanbul',
                span: 'filled',
              },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="descriptions-product" title={t('Product specifications')}>
        <div className="genux-descriptions-example">
          <GenUXDescriptions
            column={2}
            layout="vertical"
            title={t('Travel backpack')}
            bordered={bordered}
            extra={
              <GenUXButton
                size="sm"
                fill="text"
                text={bordered ? t('Hide borders') : t('Show borders')}
                onClick={() => setBordered(!bordered)}
              />
            }
            items={[
              { key: 'volume', label: t('Capacity'), children: '24 L' },
              { key: 'weight', label: t('Product weight'), children: '780 g' },
              { key: 'size', label: t('Dimensions'), children: '46 × 30 × 17 cm' },
              { key: 'color', label: t('Fabric colour'), children: t('Forest green') },
              {
                key: 'care',
                label: t('Care instructions'),
                children: t('Wipe with a damp cloth and leave to dry away from direct sunlight.'),
                span: 'filled',
              },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="descriptions-delivery" title={t('Missing and long values')}>
        <div className="genux-descriptions-example">
          <GenUXDescriptions
            size="small"
            title={t('Delivery details')}
            column={1}
            colon
            items={[
              {
                key: 'reference',
                label: t('Tracking reference'),
                children: 'TR-348202612180000148573045623619',
              },
              { key: 'cost', label: t('Shipping fee'), children: 0 },
              {
                key: 'note',
                label: t('Delivery instructions'),
                children: showNote ? t('Please leave the parcel at reception.') : null,
              },
            ]}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={showNote ? t('Remove note') : t('Add sample note')}
            onClick={() => setShowNote(!showNote)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
