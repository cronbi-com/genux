import type { ReactNode } from 'react';
import { GenUXCard } from './cards/GenUXCard';
import GenUXIconButton from './GenUXIconButton';
import Thumbnail from './Thumbnail';
import { useI18n } from './useI18n';

export type GenUXCommerceCardProps = {
  kind: 'product' | 'order';
  title: string;
  image?: Readonly<{ src: string; alt: string }>;
  /** A ready price, such as GenUXPrice. */
  price?: ReactNode;
  /** The order status, in words. */
  status?: ReactNode;
  /** One short line, such as an order number or a quantity. */
  meta?: string;
  href?: string;
  /** Shows the action that unpins the card. */
  onRemove?: () => void;
};

/** The product or order a conversation is about, small enough for a chat column. */
export default function GenUXCommerceCard({
  kind,
  title,
  image,
  price,
  status,
  meta,
  href,
  onRemove,
}: GenUXCommerceCardProps) {
  const { t } = useI18n();
  return (
    <GenUXCard
      className="genux-commerce-card"
      density="compact"
      headingLevel={5}
      purpose={kind}
      eyebrow={kind === 'product' ? t('Product') : t('Order')}
      title={title}
      titleHref={href}
      media={<Thumbnail src={image?.src} alt={image?.alt} />}
      header={
        onRemove && (
          <GenUXIconButton
            size="sm"
            fill="text"
            icon="x"
            aria-label={t('Remove {name} from the chat', { name: title })}
            onClick={() => onRemove()}
          />
        )
      }
      body={
        <div className="genux-commerce-card-facts">
          {price}
          {status && <span>{status}</span>}
          {meta && <span className="genux-commerce-card-meta">{meta}</span>}
        </div>
      }
    />
  );
}
