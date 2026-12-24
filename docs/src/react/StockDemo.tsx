import { useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import GenUXStock from './GenUXStock';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function StockDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [corrected, setCorrected] = useState(false);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="stock-week" title={t('Daily price range')}>
        <div className="genux-line-example">
          <GenUXStock
            title={t('Daily price range')}
            description={t(
              'The price rose on Monday, fell on Tuesday and closed unchanged on Wednesday.',
            )}
            unit={t('Price (₺)')}
            periods={[
              { label: t('Mon'), open: 100, high: 110, low: 98, close: 108 },
              { label: t('Tue'), open: 108, high: 112, low: 101, close: 104 },
              { label: t('Wed'), open: 104, high: 107, low: 100, close: 104 },
              { label: t('Thu'), open: 104, high: 114, low: 103, close: 111 },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="stock-check" title={t('Price validation')}>
        <div className="genux-line-example">
          <GenUXStock
            title={t('Price validation')}
            description={
              corrected
                ? t('The corrected high is 109.')
                : t('The recorded high is below the closing price.')
            }
            unit={t('Price (₺)')}
            periods={[
              { label: t('Mon'), open: 100, high: corrected ? 109 : 102, low: 97, close: 105 },
            ]}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(corrected ? 'Restore invalid value' : 'Correct the high')}
            onClick={() => setCorrected(!corrected)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
