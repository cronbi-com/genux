import { useState } from 'react';
import GenUXButton from './GenUXButton';
import GenUXProvider from './GenUXProvider';
import GenUXArea from './GenUXArea';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function AreaDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [restored, setRestored] = useState(false);
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="area-orders" title={t('Order volume')}>
        <div className="genux-line-example">
          <GenUXArea
            title={t('Order volume')}
            description={t('Orders peaked on Thursday at 112.')}
            categoryLabel={t('Day')}
            categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
            series={[{ id: 'total', label: t('Orders'), values: [62, 84, 73, 112, 98] }]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="area-gaps" title={t('Incomplete visit data')}>
        <div className="genux-line-example">
          <GenUXArea
            title={t('Incomplete visit data')}
            description={
              restored
                ? t('Wednesday had 45 visits. The series is complete.')
                : t('Wednesday was not recorded. The shaded regions stop at the gap.')
            }
            categoryLabel={t('Day')}
            categories={[t('Mon'), t('Tue'), t('Wed'), t('Thu'), t('Fri')]}
            series={[
              { id: 'total', label: t('Visits'), values: [28, 40, restored ? 45 : null, 62, 55] },
            ]}
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(restored ? 'Remove Wednesday value' : 'Restore missing value')}
            onClick={() => setRestored(!restored)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
