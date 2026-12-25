import { Statistic } from 'antd';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useI18n } from './useI18n';

export type GenUXStatisticProps = {
  title: string;
  value?: number | null;
  precision?: number;
  currency?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  loading?: boolean;
  formatter?: (value: number) => ReactNode;
};
function Value({
  title,
  value,
  precision,
  currency,
  prefix,
  suffix,
  loading,
  formatter,
}: GenUXStatisticProps) {
  const { locale, t } = useI18n();
  const missing = typeof value !== 'number' || !Number.isFinite(value);
  const digits =
    precision === undefined || !Number.isFinite(precision)
      ? undefined
      : Math.max(0, Math.min(20, Math.trunc(precision)));
  const display = () => {
    if (missing) return <span className="genux-statistic-empty">{t('No value available')}</span>;
    if (formatter) return formatter(value);
    const options: Intl.NumberFormatOptions = {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    };
    if (currency && /^[a-z]{3}$/i.test(currency)) {
      options.style = 'currency';
      options.currency = currency;
    }
    return new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', options).format(value);
  };
  return (
    <Statistic
      className="genux-statistic"
      title={title}
      loading={loading}
      aria-busy={!!loading}
      value={missing ? '' : value}
      formatter={display}
      prefix={missing ? undefined : prefix}
      suffix={missing ? undefined : suffix}
    />
  );
}

export type GenUXTimerProps = {
  title: string;
  /** Unix time in milliseconds. The host supplies the reference time. */
  value: number;
  type?: 'countdown' | 'countup';
  onFinish?: () => void;
};
function clock(seconds: number) {
  const parts = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  return parts.map(part => String(part).padStart(2, '0')).join(':');
}

function Timer({ title, value, type = 'countdown', onFinish }: GenUXTimerProps) {
  const [seconds, setSeconds] = useState<number>();
  const finish = useRef(onFinish);
  const finishedAt = useRef<number | undefined>(undefined);
  useEffect(() => {
    finish.current = onFinish;
  }, [onFinish]);
  useEffect(() => {
    if (!Number.isFinite(value)) {
      setSeconds(undefined);
      return;
    }
    let handle: ReturnType<typeof setTimeout>;
    function update() {
      // Recompute from wall time after a sleep or a throttled tab. Only whole seconds are displayed.
      const delta = type === 'countdown' ? value - Date.now() : Date.now() - value;
      const left = Math.max(
        0,
        type === 'countdown' ? Math.ceil(delta / 1000) : Math.floor(delta / 1000),
      );
      setSeconds(left);
      if (type === 'countdown' && left === 0) {
        if (finishedAt.current !== value) {
          finishedAt.current = value;
          finish.current?.();
        }
        return;
      }
      finishedAt.current = undefined;
      const remainder = Math.abs(delta) % 1000;
      handle = setTimeout(update, type === 'countdown' ? remainder || 1000 : 1000 - remainder);
    }
    update();
    return () => clearTimeout(handle);
  }, [value, type]);
  return (
    <div role="timer" aria-label={title} aria-live="off">
      <Statistic
        className="genux-statistic"
        title={title}
        value={seconds === undefined ? '--:--:--' : clock(seconds)}
        formatter={raw => raw}
      />
    </div>
  );
}
const GenUXStatistic = Object.assign(Value, { Timer });
export default GenUXStatistic;
