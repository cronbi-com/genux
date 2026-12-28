import { GenUXCard } from './cards/GenUXCard';
import GenUXSegmented from './GenUXSegmented';
import GenUXTypography from './GenUXTypography';
import { cutText, readAddress, searchPreviewLimits } from '../data/search-preview';
import { useI18n } from './useI18n';

export type GenUXSearchDevice = 'desktop' | 'mobile';
export type GenUXSearchPreviewProps = {
  title?: string;
  description?: string;
  /** Printed as text; it is never a link. */
  url?: string;
  device?: GenUXSearchDevice;
  /** Shows the switch between the two widths. */
  onDeviceChange?: (device: GenUXSearchDevice) => void;
};

/** How a page may look in search results. An estimate, not a promise of the search engine. */
export default function GenUXSearchPreview({
  title,
  description,
  url,
  device = 'desktop',
  onDeviceChange,
}: GenUXSearchPreviewProps) {
  const { t } = useI18n();
  const address = readAddress(url);
  const heading = title?.trim();
  const summary = description?.trim();
  return (
    <GenUXCard
      className="genux-search-preview"
      title={t('Search result preview')}
      header={
        onDeviceChange && (
          <GenUXSegmented<GenUXSearchDevice>
            size="sm"
            aria-label={t('Preview width')}
            value={device}
            onChange={onDeviceChange}
            options={[
              { value: 'desktop', label: t('Desktop') },
              { value: 'mobile', label: t('Phone') },
            ]}
          />
        )
      }
      body={
        <div className="genux-search-preview-result" data-device={device}>
          <GenUXTypography.Text className="genux-search-preview-url">
            {address
              ? [address.host, ...address.path].join(' › ')
              : url?.trim() || t('Add the page address')}
          </GenUXTypography.Text>
          <p className="genux-search-preview-title" data-missing={!heading || undefined}>
            {heading ? cutText(heading, searchPreviewLimits.title[device]) : t('Add a page title')}
          </p>
          <p data-missing={!summary || undefined}>
            {summary
              ? cutText(summary, searchPreviewLimits.description[device])
              : t('Add a description. Without one, the search engine picks text from the page.')}
          </p>
        </div>
      }
    />
  );
}
