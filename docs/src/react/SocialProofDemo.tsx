import { useI18n } from './useI18n';
import GenUXSocialProof from './GenUXSocialProof';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function RotatingExample() {
  const { t } = useI18n();

  return (
    <GenUXSocialProof
      messages={[
        { id: 'carts', icon: 'users', text: t('12 buyers have this in their cart') },
        { id: 'views', icon: 'user', text: t('340 views today') },
        { id: 'orders', icon: 'check', text: t('48 orders this week') },
      ]}
    />
  );
}

function SingleExample() {
  const { t } = useI18n();

  return (
    <GenUXSocialProof
      messages={[{ id: 'orders', icon: 'check', text: t('48 orders this week') }]}
    />
  );
}

export default function SocialProofDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="social-proof-rotating" title={t('Rotating facts')}>
        <RotatingExample />
      </ExamplePreview>
      <ExamplePreview id="social-proof-single" title={t('One fact')}>
        <SingleExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
