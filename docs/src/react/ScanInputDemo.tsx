import { useRef, useState } from 'react';
import { useI18n } from './useI18n';
import GenUXFlex from './GenUXFlex';
import GenUXScanInput from './GenUXScanInput';
import GenUXInput from './GenUXInput';
import GenUXProvider from './GenUXProvider';
import ExamplePreview from './ExamplePreview';

function BasicExample() {
  const { t } = useI18n();
  const area = useRef<HTMLDivElement>(null);
  const [codes, setCodes] = useState<string[]>([]);
  const [box, setBox] = useState(1);
  const [note, setNote] = useState('');
  return (
    <div ref={area}>
      <GenUXFlex orientation="vertical" gap="md" align="stretch">
        <GenUXScanInput
          scopeRef={area}
          activeLabel={t('Package {number}', { number: box })}
          onScan={code => setCodes([...codes, code])}
          onNext={() => setBox(box + 1)}
          feedback={
            codes.length
              ? {
                  status: 'success',
                  message: t('{code} added. Scans: {count}', {
                    code: codes.at(-1)!,
                    count: codes.length,
                  }),
                }
              : null
          }
        />
        <label>
          {t('Note')} <GenUXInput value={note} onChange={event => setNote(event.target.value)} />
        </label>
      </GenUXFlex>
    </div>
  );
}

function ErrorExample() {
  const { t } = useI18n();

  return (
    <GenUXScanInput
      onScan={() => {}}
      feedback={{ status: 'error', message: t('This code is not in the order.') }}
    />
  );
}

export default function ScanInputDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="scan-input-basic" title={t('Work area')}>
        <BasicExample />
      </ExamplePreview>
      <ExamplePreview id="scan-input-error" title={t('Unknown code')}>
        <ErrorExample />
      </ExamplePreview>
    </GenUXProvider>
  );
}
