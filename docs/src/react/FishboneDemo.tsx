import ExamplePreview from './ExamplePreview';
import GenUXFishbone from './GenUXFishbone';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function FishboneExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="fishbone-late"
        eyebrow={t('01 · Find the cause')}
        title={t('Why are deliveries late?')}
        text={t('The effect stands at the end of the spine. Each bone groups causes of one kind.')}
      >
        <ExamplePreview id="fishbone-late" title={t('Why are deliveries late?')}>
          <GenUXFishbone
            title={t('Causes of late deliveries')}
            description={t('Collected with the team; not in order of weight.')}
            data={{
              id: 'late',
              label: t('Late deliveries'),
              children: [
                {
                  id: 'people',
                  label: t('Staff'),
                  children: [
                    { id: 'sick', label: t('Sick leave') },
                    { id: 'new', label: t('New drivers') },
                  ],
                },
                {
                  id: 'method',
                  label: t('Method'),
                  children: [
                    { id: 'route', label: t('Long routes') },
                    { id: 'load', label: t('Late loading') },
                  ],
                },
                {
                  id: 'machine',
                  label: t('Vehicles'),
                  children: [{ id: 'old', label: t('Old vans') }],
                },
                {
                  id: 'place',
                  label: t('Place'),
                  children: [
                    { id: 'traffic', label: t('Traffic') },
                    { id: 'parking', label: t('No parking') },
                  ],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="fishbone-checked"
        eyebrow={t('02 · Checked causes')}
        title={t('Mark what is confirmed')}
        text={t('A mark separates confirmed causes from open questions.')}
      >
        <ExamplePreview id="fishbone-checked" title={t('Mark what is confirmed')}>
          <GenUXFishbone
            title={t('Causes of returned products')}
            kinds={[
              { id: 'confirmed', label: t('Confirmed') },
              { id: 'open', label: t('Open question') },
            ]}
            data={{
              id: 'returns',
              label: t('Returned products'),
              children: [
                {
                  id: 'text',
                  label: t('Product text'),
                  children: [
                    { id: 'size', label: t('Size is missing'), kind: 'confirmed' },
                    { id: 'photo', label: t('Old photo'), kind: 'open' },
                  ],
                },
                {
                  id: 'packing',
                  label: t('Packing'),
                  children: [{ id: 'thin', label: t('Thin boxes'), kind: 'confirmed' }],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function FishboneDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <FishboneExamples />
    </GraphPage>
  );
}
