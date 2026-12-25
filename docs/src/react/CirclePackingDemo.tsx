import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXCirclePacking from './GenUXCirclePacking';
import type { GenUXChartNode } from './ChartNest';
import { useI18n } from './useI18n';

export default function CirclePackingDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const nodes: readonly GenUXChartNode[] = [
    {
      id: 'studio',
      label: t('Studio'),
      children: [
        { id: 'design', label: t('Design'), value: 420 },
        { id: 'engineering', label: t('Engineering'), value: 680 },
      ],
    },
    { id: 'content', label: t('Content'), value: 240 },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="circle-packing-groups" title={t('Groups inside groups')}>
        <div className="genux-nest-example">
          <GenUXCirclePacking
            title={t('Records by group')}
            description={t('Only the area carries the amount; where a circle sits does not.')}
            nodes={nodes}
            valueLabel={t('Records')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
