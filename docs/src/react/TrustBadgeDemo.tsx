import { useI18n } from './useI18n';
import GenUXTrustBadge from './GenUXTrustBadge';
import GenUXIcon from './GenUXIcon';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function ExplainedExample() {
  const { t } = useI18n();

  return (
    <GenUXTrustBadge
      label={t('Protected payment')}
      logo={<GenUXIcon name="lock-simple" />}
      description={t('The payment reaches the seller after you confirm the delivery.')}
    />
  );
}

function ImageExample() {
  const { t } = useI18n();

  return (
    <div className="genux-trust-badge-photo">
      <GenUXTrustBadge
        surface="image"
        label={t('Protected payment')}
        logo={<GenUXIcon name="lock-simple" />}
      />
    </div>
  );
}

export default function TrustBadgeDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="trust-badge-explained" title={t('Badge with an explanation')}>
        <ExplainedExample />
      </ExamplePreview>
      <ExamplePreview id="trust-badge-image" title={t('On an image')}>
        <ImageExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
