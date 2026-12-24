import GenUXProvider from './GenUXProvider';
import GenUXViolin from './GenUXViolin';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function ViolinDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="violin-duration" title={t('Time at checkout')}>
        <div className="genux-line-example">
          <GenUXViolin
            title={t('Time at checkout')}
            description={t('The second group has a higher median checkout time.')}
            unit={t('Seconds')}
            groups={[
              { label: t('Mobile app'), values: [12, 13, 14, 14, 14, 15, 16, 17, 20, 22] },
              { label: t('Website'), values: [14, 15, 16, 19, 20, 21, 21, 22] },
            ]}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="violin-constant" title={t('Identical durations')}>
        <div className="genux-line-example">
          <GenUXViolin
            title={t('Identical durations')}
            description={t('Each of the three orders took six minutes.')}
            unit={t('Minutes')}
            groups={[{ label: t('North'), values: [6, 6, 6] }]}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
