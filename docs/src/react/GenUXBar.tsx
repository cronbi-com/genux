import ChartFrame from './ChartFrame';
import { scaleFor, useChartData, type ChartProps, type ChartSeries } from './ChartData';

export type GenUXBarProps = Omit<ChartProps, 'series'> & { series: ChartSeries };

export default function GenUXBar({ series, ...props }: GenUXBarProps) {
  const { frame, rows, min, max, fallback } = useChartData({ ...props, series: [series] });
  if (fallback) return fallback;
  const { y } = scaleFor(min, max);
  const origin = 100 - y(0);
  return (
    <ChartFrame {...frame}>
      <div className="genux-bar-list" aria-hidden="true">
        {rows.map(({ label, cells }, i) => {
          const v = series.values[i] ?? null;
          const end = v === null ? origin : 100 - y(v);
          return (
            <div key={i} className="genux-bar-row">
              <div className="genux-bar-label">
                <span>{label}</span>
                <strong>{cells[0]}</strong>
              </div>
              <svg width="100%" height="20" focusable="false">
                <line className="genux-chart-gridline" x1="0" x2="100%" y1="10" y2="10" />
                {v !== null && (
                  <rect
                    className="genux-bar-value"
                    x={Math.min(origin, end) + '%'}
                    y="3"
                    width={Math.abs(end - origin) + '%'}
                    height="14"
                    rx="2"
                  />
                )}
                <line
                  className="genux-chart-baseline"
                  x1={origin + '%'}
                  x2={origin + '%'}
                  y1="0"
                  y2="20"
                />
              </svg>
            </div>
          );
        })}
      </div>
    </ChartFrame>
  );
}
