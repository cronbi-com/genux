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
import '../src/styles/genux-qr-code.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXQRCode value="GX-284" label="Pickup code" alternative="GX-284" />
  </GenUXProvider>;
}`,
    },
    {
      id: 'status',
      title: 'Code lifecycle',
      description: 'Refresh an expired ticket and simulate a scan locally.',
      code: `import { useState } from 'react';
import GenUXProvider from '../src/react/GenUXProvider';
import GenUXQRCode from '../src/react/GenUXQRCode';
import '../src/styles/genux-qr-code.css';

export default function Example() {
  const [expired, setExpired] = useState(true);
  return <GenUXProvider appearance="docs">
    <GenUXQRCode value="DEMO-0001" label="Sample ticket" alternative="DEMO-0001"
      status={expired?'expired':'active'} onRefresh={()=>setExpired(false)} />
  </GenUXProvider>;
}`,
    },
    {
      id: 'size',
      title: 'Code size',
      description: 'Change the display size without changing the content.',
      code: `import GenUXProvider from '../src/react/GenUXProvider';
import GenUXQRCode from '../src/react/GenUXQRCode';
import '../src/styles/genux-qr-code.css';

export default function Example() {
  return <GenUXProvider appearance="docs">
    <GenUXQRCode value="MODA-07" alternative="MODA-07" label="Collection point" size={288} errorLevel="Q" />
  </GenUXProvider>;
}`,
    },
  ],
  api: [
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
