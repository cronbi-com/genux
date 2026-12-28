import type { ComponentDoc } from './catalog';
export const commerceCardComponent: ComponentDoc = {
  slug: 'commerce-card',
  title: 'Commerce card',
  summary: 'Show the product or order a conversation is about.',
  antdComponent: 'Composition: Card, Tag and Button',
  category: 'Content',
  sourceUrl: 'https://ant.design/components/card/',
  whenToUse: [
    'Pin a product or an order above a message thread.',
    'Pass only what the reader may see; permission stays with the host.',
  ],
  examples: [
    {
      id: 'product',
      title: 'Product with an action',
      description: 'The remove button reads the product name.',
      code: `import { useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCommerceCard from '../src/react/GenUXCommerceCard';
import GenUXPrice from '../src/react/GenUXPrice';
import GenUXButton from '../src/react/GenUXButton';
import '../src/styles/genux-card.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-commerce-card.css';

export default function Example() {
  const { t } = useI18n();
  const [shown, setShown] = useState(true);
  return (
    <GenUXProvider appearance="docs">
      shown ?{' '}
      <GenUXCommerceCard
        kind="product"
        title={t('Steel water bottle, 750 ml')}
        image={{ src: '/selection/coast.svg', alt: '' }}
        price={<GenUXPrice size="small" amount={189.9} currency="TRY" unit={t('piece')} />}
        href="#commerce-card"
        onRemove={() => setShown(false)}
      />{' '}
      :{' '}
      <GenUXButton
        fill="outline"
        text={t('Pin the product again')}
        onClick={() => setShown(true)}
      />
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'order',
      title: 'Order with a status',
      description: 'Without a picture the frame keeps its size and shows an icon.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXCommerceCard from '../src/react/GenUXCommerceCard';
import GenUXPill from '../src/react/GenUXPill';
import '../src/styles/genux-card.css';
import '../src/styles/genux-price.css';
import '../src/styles/genux-commerce-card.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXCommerceCard
        kind="order"
        title={t('Order {number}', { number: '10428' })}
        status={<GenUXPill>{t('On the way')}</GenUXPill>}
        meta={t('3 items')}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'kind',
      type: "'product' | 'order'",
      defaultValue: 'Required',
      description: 'What the card stands for; printed above the title.',
    },
    {
      property: 'title',
      type: 'string',
      defaultValue: 'Required',
      description: 'Product name or order number. Cut after two lines.',
    },
    {
      property: 'image',
      type: '{ src: string; alt: string }',
      defaultValue: 'undefined',
      description: 'Small picture. A missing or broken one becomes an icon box.',
    },
    {
      property: 'price',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'A ready price, such as GenUXPrice.',
    },
    {
      property: 'status',
      type: 'ReactNode',
      defaultValue: 'undefined',
      description: 'The order status in words.',
    },
    {
      property: 'meta',
      type: 'string',
      defaultValue: 'undefined',
      description: 'One short line, such as a quantity.',
    },
    {
      property: 'href',
      type: 'string',
      defaultValue: 'undefined',
      description: 'Makes the title a real link.',
    },
    {
      property: 'onRemove',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Shows the remove button.',
    },
  ],
  accessibility: ['The title is the only link, so the remove button stays separate.'],
  notes: [
    'The small picture is a plain image with an icon fallback. The Image component needs more room for its retry action.',
  ],
};
