import { QRCode, Spin } from 'antd';
import type { ReactNode } from 'react';
import GenUXButton from './GenUXButton';
import { useI18n } from './useI18n';

export type GenUXQRCodeProps = {
  label: string;
  value: string;
  alternative: ReactNode;
  status?: 'active' | 'loading' | 'expired' | 'scanned';
  onRefresh?: () => void;
  size?: number;
  errorLevel?: 'L' | 'M' | 'Q' | 'H';
};
export default function GenUXQRCode({
  label,
  value,
  alternative,
  status = 'active',
  onRefresh,
  size = 192,
  errorLevel = 'M',
}: GenUXQRCodeProps) {
  const { t } = useI18n();
  const pixels = Number.isFinite(size) ? Math.min(480, Math.max(128, size)) : 192;
  // Keep oversized text out of the encoder. Byte capacity depends on error correction.
  const capacity = { L: 2953, M: 2331, Q: 1663, H: 1273 }[errorLevel];
  const active =
    status === 'active' && !!value.trim() && new TextEncoder().encode(value).length <= capacity;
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
      <div className="genux-qr-surface" style={{ width: pixels }} aria-hidden="true">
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
      {status === 'expired' && onRefresh && (
        <GenUXButton size="sm" fill="outline" text={t('Refresh code')} onClick={onRefresh} />
      )}
    </div>
  );
}
