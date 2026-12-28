import GenUXSlaIndicator from './GenUXSlaIndicator';
import { useI18n } from './useI18n';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';
const reference = new Date('2027-03-10T09:00:00Z');

function StatesExample() {
  return (
    <div className="genux-sla-example">
      <GenUXSlaIndicator
        now={reference}
        startedOn="2027-03-10T06:00:00Z"
        responseBy="2027-03-10T14:30:00Z"
      />
      <GenUXSlaIndicator
        now={reference}
        startedOn="2027-03-10T06:00:00Z"
        responseBy="2027-03-10T09:25:00Z"
      />
      <GenUXSlaIndicator
        now={reference}
        startedOn="2027-03-08T06:00:00Z"
        responseBy="2027-03-09T07:00:00Z"
      />
    </div>
  );
}

function ResolutionExample() {
  return (
    <GenUXSlaIndicator
      now={reference}
      responseBy="2027-03-10T08:00:00Z"
      respondedOn="2027-03-10T07:40:00Z"
      resolutionBy="2027-03-12T15:00:00Z"
    />
  );
}

export default function SlaIndicatorDemo({
  documentation = false,
}: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="sla-indicator-states" title={t('On time, soon and overdue')}>
        <StatesExample />
      </ExamplePreview>
      <ExamplePreview id="sla-indicator-resolution" title={t('After the first response')}>
        <ResolutionExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
