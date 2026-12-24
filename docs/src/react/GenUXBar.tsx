import ChartFrame from './ChartFrame';
import { scaleFor, useChartData, type ChartProps, type ChartSeries } from './ChartData';

export type GenUXBarProps = Omit<ChartProps, 'series'> & {
  series: ChartSeries;
  compareWith?: ChartSeries;
  thickness?: 8 | 14 | 18;
};

export default function GenUXBar({ series, compareWith, thickness = 14, ...props }: GenUXBarProps) {
  const datasets = compareWith ? [series, compareWith] : [series];
  const { frame, rows, min, max, fallback } = useChartData({ ...props, series: datasets });
  if (fallback) return fallback;
  const { y } = scaleFor(min, max);
  const origin = 100 - y(0);
  return (
    <ChartFrame {...frame}>
      <div className="genux-bar-list" aria-hidden="true">
        {rows.map(({ label, cells }, i) => (
          <div className="genux-bar-group" key={i}>
            {datasets.map((dataset, j) => {
              const v = dataset.values[i] ?? null;
              const end = v === null ? origin : 100 - y(v);
              return (
                <div key={dataset.id} className="genux-bar-row">
                  <div className="genux-bar-label">
                    <span>
                      {label}
                      {compareWith ? ' · ' + dataset.label : ''}
                    </span>
                    <strong>{cells[j]}</strong>
                  </div>
                  <svg width="100%" height="20" focusable="false">
                    <line className="genux-chart-gridline" x1="0" x2="100%" y1="10" y2="10" />
                    {v !== null && (
                      <rect
                        className="genux-bar-value"
                        x={Math.min(origin, end) + '%'}
                        y={(20 - thickness) / 2}
                        width={Math.abs(end - origin) + '%'}
                        height={thickness}
                        data-comparison={j === 1}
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
        ))}
      </div>
    </ChartFrame>
  );
}
