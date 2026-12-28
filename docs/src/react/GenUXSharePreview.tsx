import { GenUXCard } from './cards/GenUXCard';
import GenUXImage from './GenUXImage';
import { readAddress } from '../data/search-preview';
import { useI18n } from './useI18n';

export type GenUXSharePreviewProps = {
  title?: string;
  description?: string;
  /** Cover image; 1200 by 630 pixels fits the 1.91:1 frame. */
  image?: string;
  /** Only the host name is printed. */
  url?: string;
};

/** The card people see when a page is shared on a social network. */
export default function GenUXSharePreview({
  title,
  description,
  image,
  url,
}: GenUXSharePreviewProps) {
  const { t } = useI18n();
  return (
    <GenUXCard
      className="genux-share-preview"
      outlined
      density="compact"
      title={title?.trim() || t('Add a share title')}
      eyebrow={readAddress(url)?.host ?? t('No valid address')}
      description={description?.trim() || undefined}
      media={
        <>
          <GenUXImage src={image} alt={t('Cover image')} preview={false} />
          {!image?.trim() && (
            <p>{t('Add a cover image. The network may pick another one from the page.')}</p>
          )}
        </>
      }
    />
  );
}
