import type { ComponentDoc } from './catalog';
export const descriptionsComponent: ComponentDoc = {
  slug: 'descriptions',
  title: 'Descriptions',
  summary: 'Pair labels with values so people can scan a single order, delivery or product record.',
  antdComponent: 'Descriptions',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/descriptions/',
  whenToUse: [
    'Use a record for one item. Use a table to compare many items.',
    'Keep units with their values and give long addresses a full row.',
  ],
  examples: [
    {
      id: 'order',
      title: 'Order summary',
      description: 'The delivery address fills the rest of its row.',
      code: `import GenUXDescriptions from '../src/react/GenUXDescriptions';
import GenUXProvider from '../src/react/GenUXProvider';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-descriptions.css';

export default function Example({
  orderLayout = 'horizontal',
  columnLimit = 3,
  density = 'middle',
}: {
  orderLayout?: 'horizontal' | 'vertical';
  columnLimit?: 3 | 2 | 1;
  density?: 'middle' | 'small' | 'default';
} = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-descriptions-example">
        <GenUXDescriptions
          column={columnLimit}
          layout={orderLayout}
          size={density}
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'product',
      title: 'Product specifications',
      description: 'Try a two-column record with labels above the values.',
      code: `import { useState } from 'react';
import GenUXDescriptions from '../src/react/GenUXDescriptions';
import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-descriptions.css';

export default function Example({
  density = 'middle',
}: { density?: 'middle' | 'small' | 'default' } = {}) {
  const { t } = useI18n();
  const [borders, setBorders] = useState<'shown' | 'hidden'>('shown');
  const bordered = borders === 'shown';

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-descriptions-example">
        <GenUXDescriptions
          size={density}
          column={2}
          layout="vertical"
          title={t('Travel backpack')}
          bordered={bordered}
          extra={
            <GenUXButton
              size="sm"
              fill="text"
              text={bordered ? t('Hide borders') : t('Show borders')}
              onClick={() => setBorders(bordered ? 'hidden' : 'shown')}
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
              children: t(
                'Wipe with a damp cloth and leave to dry away from direct sunlight.',
              ),
              span: 'filled',
            },
          ]}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'delivery',
      title: 'Missing and long values',
      description: 'Add or remove a delivery note without hiding a zero shipping fee.',
      code: `import { useState } from 'react';
import GenUXDescriptions from '../src/react/GenUXDescriptions';
import GenUXButton from '../src/react/GenUXButton';
import GenUXProvider from '../src/react/GenUXProvider';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-descriptions.css';

export default function Example() {
  const { t } = useI18n();
  const [showNote, setShowNote] = useState(false);

  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'items',
      type: 'readonly GenUXDescriptionItem[]',
      defaultValue: 'Required',
      description: 'Provide a unique key, a label and children for each field.',
    },
    {
      property: 'items[].span',
      type: "1 | 2 | 3 | 'filled'",
      defaultValue: '1',
      description: 'Span multiple columns or fill the rest of a row.',
    },
    {
      property: 'title / extra',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Heading and optional action above the record.',
    },
    {
      property: 'column',
      type: '1 | 2 | 3',
      defaultValue: '3',
      description: 'Maximum number of fields per row.',
    },
    {
      property: 'layout',
      type: "'vertical' | 'horizontal'",
      defaultValue: 'horizontal',
      description: 'Below 480 CSS pixels the layout switches to vertical.',
    },
    {
      property: 'bordered / colon',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Separate cells with borders or add punctuation to horizontal labels.',
    },
    {
      property: 'size',
      type: "'small' | 'middle' | 'default'",
      defaultValue: 'middle',
      description: 'Adjusts cell spacing without shrinking readable text.',
    },
    {
      property: 'emptyText',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'Replaces the localized explanation for a missing value or an empty record.',
    },
  ],
  accessibility: [
    'Keep labels visible. Small containers stack each value below its label.',
    'A missing value has a text explanation. A measured zero stays visible.',
  ],
  notes: [
    'Columns follow the available space inside the component. At 600 and 960 CSS pixels a second and third column can fit.',
  ],
};
