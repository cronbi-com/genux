import type { ComponentDoc } from './catalog';
export const scanInputComponent: ComponentDoc = {
  slug: 'scan-input',
  title: 'Scan input',
  summary: 'Read barcodes from a scanner that types like a keyboard.',
  antdComponent: 'Composition: Input, Tag and Alert',
  category: 'Data entry',
  sourceUrl: 'https://ant.design/components/input/',
  whenToUse: [
    'Use it for packing and stock work with a hand scanner.',
    'Decide in the host what a repeated code means; every scan is reported.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Work area',
      description:
        'A fast scan is caught anywhere in the area; slow typing in the note stays in the note.',
      code: `import { useRef, useState } from 'react';
import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXFlex from '../src/react/GenUXFlex';
import GenUXScanInput from '../src/react/GenUXScanInput';
import GenUXInput from '../src/react/GenUXInput';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-scan-input.css';

export default function Example() {
  const { t } = useI18n();
  const area = useRef<HTMLDivElement>(null);
  const [codes, setCodes] = useState<string[]>([]);
  const [box, setBox] = useState(1);
  const [note, setNote] = useState('');
  return (
    <GenUXProvider appearance="docs">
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
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'error',
      title: 'Unknown code',
      description: 'The result has an icon and a text.',
      code: `import { useI18n } from '../src/react/useI18n';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXScanInput from '../src/react/GenUXScanInput';
import '../src/styles/genux-flex.css';
import '../src/styles/data-entry-catalog.css';
import '../src/styles/genux-feedback.css';
import '../src/styles/genux-scan-input.css';

export default function Example() {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <GenUXScanInput
        onScan={() => {}}
        feedback={{ status: 'error', message: t('This code is not in the order.') }}
      />
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'activeLabel',
      type: 'string',
      defaultValue: 'undefined',
      description: 'The package or shelf that receives the next scan.',
    },
    {
      property: 'feedback',
      type: '{ status; message } | null',
      defaultValue: 'undefined',
      description: 'Result of the last scan: success, warning or error.',
    },
    {
      property: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Stops typing and scanning.',
    },
    {
      property: 'scopeRef',
      type: 'RefObject<HTMLElement>',
      defaultValue: 'undefined',
      description: 'Work area in which a scan is caught without focus in the field.',
    },
    {
      property: 'onScan',
      type: '(code: string) => void',
      defaultValue: 'Required',
      description: 'Runs for every scan, repeated codes included.',
    },
    {
      property: 'onNew',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Shows the new package button; F2 in the area does the same.',
    },
    {
      property: 'onNext',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Shows the next package button; F3 in the area does the same.',
    },
  ],
  accessibility: ['Tab always leaves the field, and the result is announced.'],
  notes: [
    'A scanner is told from a person by the time between two keys. A scan into another field of the area is taken out of that field again.',
  ],
};
