import { useEffect, useState } from 'react';
import GenUXProvider from './GenUXProvider';
import GenUXQRCode from './GenUXQRCode';
import GenUXButton from './GenUXButton';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function QRCodeDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [large, setLarge] = useState(false);
  const [status, setStatus] = useState<'expired' | 'loading' | 'active' | 'scanned'>('expired');
  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (status !== 'loading') return;
    const handle = setTimeout(() => {
      setVersion(value => value + 1);
      setStatus('active');
    }, 800);
    return () => clearTimeout(handle);
  }, [status]);
  const ticket = 'DEMO-' + String(version).padStart(4, '0');
  return (
    <GenUXProvider appearance={documentation ? 'docs' : undefined}>
      <ExamplePreview id="qr-code-pickup" title={t('Pickup code')}>
        <div className="genux-qr-example">
          <GenUXQRCode
            label={t('Pickup code')}
            value="GX-284"
            alternative={t('Show this number at pickup · GX-284')}
          />
        </div>
      </ExamplePreview>
      <ExamplePreview id="qr-code-status" title={t('Code lifecycle')}>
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
      </ExamplePreview>
      <ExamplePreview id="qr-code-size" title={t('Code size')}>
        <div className="genux-qr-example">
          <GenUXQRCode
            label={t('Collection point')}
            value="MODA-07"
            alternative="MODA-07"
            size={large ? 288 : 160}
            errorLevel="Q"
          />
          <GenUXButton
            size="sm"
            fill="outline"
            text={t(large ? 'Reduce code size' : 'Enlarge code')}
            onClick={() => setLarge(!large)}
          />
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
