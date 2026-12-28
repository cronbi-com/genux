import { useI18n } from './useI18n';
import GenUXSharePreview from './GenUXSharePreview';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();

  return (
    <GenUXSharePreview
      image="/selection/city.svg"
      url="https://shop.example/spring"
      title={t('Spring collection')}
      description={t('New arrivals for home and office.')}
    />
  );
}

function MissingExample() {
  return <GenUXSharePreview url="not an address" />;
}

export default function SharePreviewDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="share-preview-basic" title={t('Cover, title and domain')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="share-preview-missing" title={t('Missing cover and address')}>
        <MissingExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
