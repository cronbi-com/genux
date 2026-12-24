import ExamplePreview from './ExamplePreview';
import GenUXMindMap from './GenUXMindMap';
import { GraphPage, GraphSection } from './GraphDemoSection';
import { useI18n } from './useI18n';

function MindMapExamples() {
  const { t } = useI18n();
  return (
    <>
      <GraphSection
        id="mind-map-launch"
        eyebrow={t('01 · One subject')}
        title={t('Ideas around a subject')}
        text={t('The subject stands in the middle and the ideas grow to both sides.')}
      >
        <ExamplePreview id="mind-map-launch" title={t('Ideas around a subject')}>
          <GenUXMindMap
            title={t('Opening the new shop')}
            data={{
              id: 'shop',
              label: t('New shop'),
              children: [
                {
                  id: 'place',
                  label: t('Place'),
                  children: [
                    { id: 'rent', label: t('Rent') },
                    { id: 'light', label: t('Lighting') },
                  ],
                },
                {
                  id: 'people',
                  label: t('Staff'),
                  children: [
                    { id: 'hire', label: t('Hiring') },
                    { id: 'training', label: t('Training') },
                  ],
                },
                {
                  id: 'news',
                  label: t('News'),
                  children: [
                    { id: 'mail', label: t('Newsletter') },
                    { id: 'street', label: t('Street signs') },
                  ],
                },
                {
                  id: 'day',
                  label: t('First day'),
                  children: [
                    { id: 'guests', label: t('Guests') },
                    { id: 'offer', label: t('Opening offer') },
                  ],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
      <GraphSection
        id="mind-map-branches"
        eyebrow={t('02 · Step by step')}
        title={t('Open the ideas one by one')}
        text={t('Start with the main ideas in a meeting and open a branch when you talk about it.')}
      >
        <ExamplePreview id="mind-map-branches" title={t('Open the ideas one by one')}>
          <GenUXMindMap
            title={t('Better deliveries')}
            defaultExpandLevel={1}
            data={{
              id: 'delivery',
              label: t('Deliveries'),
              children: [
                {
                  id: 'time',
                  label: t('Timing'),
                  children: [
                    { id: 'slots', label: t('Shorter time slots') },
                    { id: 'evening', label: t('Evening tour') },
                  ],
                },
                {
                  id: 'contact',
                  label: t('Contact'),
                  children: [{ id: 'message', label: t('Message on the way') }],
                },
              ],
            }}
          />
        </ExamplePreview>
      </GraphSection>
    </>
  );
}

export default function MindMapDemo({ documentation = false }: { documentation?: boolean } = {}) {
  return (
    <GraphPage documentation={documentation}>
      <MindMapExamples />
    </GraphPage>
  );
}
