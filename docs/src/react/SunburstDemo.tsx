import ExamplePreview from './ExamplePreview';
import GenUXProvider from './GenUXProvider';
import GenUXSunburst from './GenUXSunburst';
import type { GenUXChartNode } from './ChartNest';
import { useI18n } from './useI18n';

export default function SunburstDemo({ documentation = false }: { documentation?: boolean } = {}) {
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
    {
      id: 'records',
      label: t('Records'),
      children: [
        { id: 'active', label: t('Active records'), value: 310 },
        { id: 'archived', label: t('Archived records'), value: 190 },
      ],
    },
  ];
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="sunburst-records" title={t('Levels as rings')}>
        <div className="genux-nest-example">
          <GenUXSunburst
            title={t('Records by area')}
            description={t('Each ring is one level; an angle is a share of its parent.')}
            nodes={nodes}
            valueLabel={t('Records')}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
