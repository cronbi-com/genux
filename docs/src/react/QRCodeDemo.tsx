import { ExampleSettings, ExampleChoice } from './ExampleSettings';
import { useEffect, useState } from 'react';
import GenUXProvider from './GenUXProvider';
import { usePreviewContext } from './PreviewContext';
import GenUXQRCode from './GenUXQRCode';
import GenUXButton from './GenUXButton';
import ExamplePreview from './ExamplePreview';
import { useI18n } from './useI18n';

export default function QRCodeDemo({ documentation = false }: { documentation?: boolean } = {}) {
  const { t } = useI18n();
  const [pixels, setPixels] = useState<192 | 128 | 160 | 256 | 320>(192);
  const [correction, setCorrection] = useState<'M' | 'L' | 'Q' | 'H'>('M');
  const [collectionSize, setCollectionSize] = useState<160 | 288>(160);
  const standalone = usePreviewContext() !== null || !documentation;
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
      <ExampleSettings title="QRCode">
        <ExampleChoice
          label="Pickup code size (px)"
          value={pixels}
          onChange={setPixels}
          options={[
            [192, '192'],
            [128, '128'],
            [160, '160'],
            [256, '256'],
            [320, '320'],
          ]}
        />
        <ExampleChoice
          label="Error correction"
          value={correction}
          onChange={setCorrection}
          options={[
            ['M', 'M'],
            ['L', 'L'],
            ['Q', 'Q'],
            ['H', 'H'],
          ]}
        />
        <ExampleChoice
          label="Collection point size (px)"
          value={collectionSize}
          onChange={setCollectionSize}
          options={[
            [160, '160'],
            [288, '288'],
          ]}
        />
      </ExampleSettings>
      <ExamplePreview id="qr-code-pickup" title={t('Pickup code')}>
        <div className="genux-qr-example">
          <GenUXQRCode
            label={t('Pickup code')}
            downloadable
            size={pixels}
            boostLevel={false}
            errorLevel={correction}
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
            size={collectionSize}
            errorLevel="Q"
          />
          {standalone && (
            <GenUXButton
              size="sm"
              fill="outline"
              text={t(collectionSize === 288 ? 'Reduce code size' : 'Enlarge code')}
              onClick={() => setCollectionSize(collectionSize === 288 ? 160 : 288)}
            />
          )}
        </div>
      </ExamplePreview>
    </GenUXProvider>
  );
}
