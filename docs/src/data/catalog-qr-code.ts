import type { ComponentDoc } from './catalog';
export const qrCodeComponent: ComponentDoc = {
  slug: 'qr-code',
  title: 'QRCode',
  summary: 'Display a scannable code, an alternative way to continue and a clear status.',
  antdComponent: 'QRCode',
  category: 'Data display',
  sourceUrl: 'https://ant.design/components/qr-code/',
  whenToUse: [
    'Offer a readable reference or a link for people who cannot scan the code.',
    'Use a short value and keep the area around the code clear.',
  ],
  examples: [
    {
      id: 'pickup',
      title: 'Pickup code',
      description: 'Use the same pickup number with or without a camera.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXQRCode from '../src/react/GenUXQRCode';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-qr-code.css';

export default function Example({
  pixels = 192,
  correction = 'M',
}: { pixels?: 192 | 128 | 160 | 256 | 320; correction?: 'M' | 'L' | 'Q' | 'H' } = {}) {
  const { t } = useI18n();

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-qr-example">
        <GenUXQRCode
          label={t('Pickup code')}
          downloadable
          size={pixels}
          boostLevel={false} errorLevel={correction}
          value="GX-284"
          alternative={t('Show this number at pickup · GX-284')}
        />
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'status',
      title: 'Code lifecycle',
      description: 'Refresh an expired ticket and simulate a scan locally.',
      code: `import { useEffect, useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXQRCode from '../src/react/GenUXQRCode';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-qr-code.css';

export default function Example() {
  const { t } = useI18n();
  const [status, setStatus] = useState<'expired' | 'loading' | 'active' | 'scanned'>(
    'expired',
  );
  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (status !== 'loading') return;
    const handle = setTimeout(() => {
      setVersion((value) => value + 1);
      setStatus('active');
    }, 800);
    return () => clearTimeout(handle);
  }, [status]);
  const ticket = 'DEMO-' + String(version).padStart(4, '0');

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-qr-example">
        <GenUXQRCode
          label={t('Sample ticket')}
          value={ticket}
          alternative={ticket}
          status={status}
          onRefresh={() => setStatus('loading')}
        />
        {status === 'active' && (
          <GenUXButton
            size="sm"
            fill="outline"
            text={t('Simulate scan')}
            onClick={() => setStatus('scanned')}
          />
        )}
        {status === 'scanned' && (
          <GenUXButton
            size="sm"
            fill="outline"
            text={t('Reset demo')}
            onClick={() => setStatus('expired')}
          />
        )}
      </div>
    </GenUXProvider>
  );
}`,
    },
    {
      id: 'size',
      title: 'Code size',
      description: 'Change the display size without changing the content.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXQRCode from '../src/react/GenUXQRCode';
import GenUXButton from '../src/react/GenUXButton';
import { useI18n } from '../src/react/useI18n';
import '../src/styles/genux-qr-code.css';

export default function Example() {
  const { t } = useI18n();
  const [collectionSize, setCollectionSize] = useState<160 | 288>(160);

  return (
    <GenUXProvider appearance="docs">
      <div className="genux-qr-example">
        <GenUXQRCode
          label={t('Collection point')}
          value="MODA-07"
          alternative="MODA-07"
          size={collectionSize}
          errorLevel="Q"
        />
        {
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(collectionSize === 288 ? 'Reduce code size' : 'Enlarge code')}
            onClick={() => setCollectionSize(collectionSize === 288 ? 160 : 288)}
          />
        }
      </div>
    </GenUXProvider>
  );
}`,
    },
  ],
  api: [
    {
      property: 'boostLevel',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Allow a stronger correction level when it fits. Turn off for an exact level.',
    },

    {
      property: 'downloadable',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Offer an SVG download only while the code is active and valid.',
    },

    {
      property: 'value',
      type: 'string',
      defaultValue: 'Required',
      description: 'Short text to encode locally.',
    },
    {
      property: 'label',
      type: 'string',
      defaultValue: 'Required',
      description: 'Describe the purpose of the code.',
    },
    {
      property: 'alternative',
      type: 'ReactNode',
      defaultValue: 'Required',
      description: 'Accessible alternative displayed while the code is active.',
    },
    {
      property: 'status',
      type: "'active' | 'expired' | 'loading' | 'scanned'",
      defaultValue: 'active',
      description: 'Only the active state renders a code.',
    },
    {
      property: 'onRefresh',
      type: '() => void',
      defaultValue: 'undefined',
      description: 'Ask the host to issue a fresh code.',
    },
    {
      property: 'size',
      type: 'number',
      defaultValue: '192',
      description: 'Preferred side length from 128 to 480 CSS pixels.',
    },
    {
      property: 'errorLevel',
      type: "'L' | 'M' | 'Q' | 'H'",
      defaultValue: 'M',
      description: 'Choose the QR error correction level.',
    },
  ],
  accessibility: ['State changes are announced. A camera is optional.'],
  notes: [
    'The example uses local text. In production the service must enforce expiry and confirm scans.',
  ],
};
