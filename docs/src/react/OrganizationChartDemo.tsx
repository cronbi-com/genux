import ExamplePreview from './ExamplePreview';
import GenUXOrganizationChart from './GenUXOrganizationChart';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function OrganizationChartExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="organization-chart-team"
        eyebrow={t('01 · Who reports to whom')}
        title={t('A team')}
        text={t(
          'The name comes first and the role stands below it. A narrow place shows the same team as an indented list.',
        )}
      >
        <ExamplePreview id="organization-chart-team" title={t('A team')}>
          <GenUXOrganizationChart
            title={t('Shop team')}
            description={t('Six people and the person each one reports to.')}
            data={{
              id: 'elif',
              label: t('Elif Kaya'),
              detail: t('Shop manager'),
              children: [
                {
                  id: 'can',
                  label: t('Can Demir'),
                  detail: t('Sales lead'),
                  children: [
                    { id: 'zeynep', label: t('Zeynep Arslan'), detail: t('Sales') },
                    { id: 'mert', label: t('Mert Aydın'), detail: t('Sales') },
                  ],
                },
                {
                  id: 'deniz',
                  label: t('Deniz Şahin'),
                  detail: t('Stock lead'),
                  children: [{ id: 'ece', label: t('Ece Yılmaz'), detail: t('Warehouse') }],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="organization-chart-branches"
        eyebrow={t('02 · Large organizations')}
        title={t('Open one branch at a time')}
        text={t('defaultExpandLevel keeps the first view short. The table still lists every team.')}
      >
        <ExamplePreview id="organization-chart-branches" title={t('Open one branch at a time')}>
          <GenUXOrganizationChart
            title={t('Company teams')}
            defaultExpandLevel={1}
            kinds={[
              { id: 'own', label: t('Own team') },
              { id: 'partner', label: t('Partner') },
            ]}
            data={{
              id: 'company',
              label: t('Company'),
              kind: 'own',
              children: [
                {
                  id: 'product',
                  label: t('Product'),
                  kind: 'own',
                  children: [
                    { id: 'design', label: t('Design'), kind: 'own' },
                    { id: 'build', label: t('Development'), kind: 'own' },
                  ],
                },
                {
                  id: 'service',
                  label: t('Service'),
                  kind: 'own',
                  children: [
                    { id: 'phone', label: t('Phone support'), kind: 'partner' },
                    { id: 'field', label: t('Field team'), kind: 'own' },
                  ],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function OrganizationChartDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <OrganizationChartExamples />
    </GraphPage>
  );
}
