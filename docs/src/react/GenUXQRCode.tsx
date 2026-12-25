import { QRCode, Spin } from 'antd';
import { useRef, type ReactNode } from 'react';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';

export type GenUXQRCodeProps = {
  label: string;
  value: string;
  alternative: ReactNode;
  status?: 'active' | 'loading' | 'expired' | 'scanned';
  onRefresh?: () => void;
  downloadable?: boolean;
  boostLevel?: boolean;
  size?: number;
  errorLevel?: 'L' | 'M' | 'Q' | 'H';
};
export default function GenUXQRCode({
  label,
  value,
  alternative,
  status = 'active',
  onRefresh,
  downloadable = false,
  boostLevel = true,
  size = 192,
  errorLevel = 'M',
}: GenUXQRCodeProps) {
  const { t } = useI18n();
  const pixels = Number.isFinite(size) ? Math.min(480, Math.max(128, size)) : 192;
  // Keep oversized text out of the encoder. Byte capacity depends on error correction.
  const capacity = { L: 2953, M: 2331, Q: 1663, H: 1273 }[errorLevel];
  const active =
    status === 'active' && !!value.trim() && new TextEncoder().encode(value).length <= capacity;
  const surface = useRef<HTMLDivElement>(null);
  function download() {
    const svg = surface.current?.querySelector('svg')?.cloneNode(true);
    if (!active || !(svg instanceof window.SVGSVGElement)) return;
    svg.setAttribute('width', String(pixels));
    svg.setAttribute('height', String(pixels));
    const link = document.createElement('a');
    link.download = 'qr-code.svg';
    link.href =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(new window.XMLSerializer().serializeToString(svg));
    link.click();
  }
  const message =
    status === 'expired'
      ? t('Code expired')
      : status === 'loading'
        ? t('Preparing code')
        : status === 'scanned'
          ? t('Code scanned')
          : active
            ? t('Ready to scan')
            : t('Code unavailable');
  return (
    <div className="genux-qr-code" role="group" aria-label={label}>
      <div ref={surface} className="genux-qr-surface" style={{ width: pixels }} aria-hidden="true">
        {active ? (
          <QRCode
            value={value}
            size={pixels}
            type="svg"
            style={{ width: '100%', height: '100%' }}
            bordered={false}
            color="black"
            bgColor="white"
            marginSize={4}
            boostLevel={boostLevel}
            errorLevel={errorLevel}
          />
        ) : status === 'loading' ? (
          <Spin />
        ) : (
          <span>{label}</span>
        )}
      </div>
      <span role="status">{message}</span>
      {status === 'active' && <div>{alternative}</div>}
      {downloadable && active && (
        <GenUXButton size="sm" fill="outline" text={t('Download QR code')} onClick={download} />
      )}
      {status === 'expired' && onRefresh && (
        <GenUXButton size="sm" fill="outline" text={t('Refresh code')} onClick={onRefresh} />
      )}
    </div>
  );
}
