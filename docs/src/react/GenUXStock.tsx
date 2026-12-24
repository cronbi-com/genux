import StatPlot, {
  StatNotice,
  center,
  statScale,
  extentOf,
  pct,
  useStatFormat,
  type StatHeading,
} from './StatPlot';
export type GenUXStockProps = StatHeading & {
  variant?: 'candle' | 'ohlc';
  unit: string;
  periods: readonly { label: string; open: number; high: number; low: number; close: number }[];
};
export default function GenUXStock({
  unit,
  periods,
  variant = 'candle',
  ...heading
}: GenUXStockProps) {
  const { t, number } = useStatFormat();
  if (!periods.length) return <StatNotice {...heading} />;
  if (
    !unit.trim() ||
    periods.some(
      ({ label, open, high, low, close }) =>
        !label.trim() ||
        ![open, high, low, close].every(Number.isFinite) ||
        low > Math.min(open, close) ||
        high < Math.max(open, close),
    )
  )
    return (
      <StatNotice
        {...heading}
        issue="Name each period and unit. The high and low must contain both open and close."
      />
    );
  const { lo, hi } = extentOf(periods.flatMap(p => [p.low, p.high]));
  const scale = statScale(lo, hi);
  const table = {
    rowHeading: t('Period'),
    columns: [
      { id: 'open', label: t('Opening price') },
      { id: 'high', label: t('Session high') },
      { id: 'low', label: t('Session low') },
      { id: 'close', label: t('Closing price') },
    ],
    rows: periods.map(p => ({
      label: p.label,
      cells: [p.open, p.high, p.low, p.close].map(number),
    })),
  };
  const legend = ['up', 'down', 'flat'].map((id, i) => ({
    id,
    label: t(['Higher close', 'Lower close', 'Unchanged close'][i]!),
    symbol: (
      <svg width="22" height="16" aria-hidden="true" data-candle-key={id}>
        {id === 'flat' ? (
          <line x1="1" x2="21" y1="8" y2="8" />
        ) : (
          <rect x="3" y="2" width="16" height="12" />
        )}
      </svg>
    ),
  }));
  return (
    <StatPlot
      {...heading}
      table={table}
      axis={unit}
      scale={scale}
      legend={variant === 'candle' ? legend : undefined}
    >
      {() =>
        periods.map(({ open, close, low, high }, i) => {
          const x = pct(center(i, periods.length));
          const a = scale.y(open),
            b = scale.y(close);
          return (
            <g key={i} data-candle={close === open ? 'flat' : close > open ? 'up' : 'down'}>
              <line x1={x} x2={x} y1={pct(scale.y(low))} y2={pct(scale.y(high))} />
              <svg x={x} y="0" width="1" height="100%" overflow="visible">
                {variant === 'ohlc' ? (
                  <>
                    <line x1="-10" x2="0" y1={pct(a)} y2={pct(a)} />
                    <line x1="0" x2="10" y1={pct(b)} y2={pct(b)} />
                  </>
                ) : open === close ? (
                  <line x1="-12" x2="12" y1={pct(a)} y2={pct(a)} />
                ) : (
                  <rect x="-12" width="24" y={pct(Math.min(a, b))} height={pct(Math.abs(a - b))} />
                )}
              </svg>
            </g>
          );
        })
      }
    </StatPlot>
  );
}
