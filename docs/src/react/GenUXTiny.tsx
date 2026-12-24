import ChartFrame from './ChartFrame';
import { areaRuns, scaleFor, useChartData, type ChartProps, type ChartSeries } from './ChartData';
import { useI18n } from './useI18n';

export type GenUXTinyProps = Omit<ChartProps, 'series'> & {
  series: ChartSeries;
  collapsibleTable?: boolean;
  variant?: 'line' | 'area' | 'column' | 'progress';
};

export default function GenUXTiny({
  series,
  variant = 'line',
  collapsibleTable = true,
  ...props
}: GenUXTinyProps) {
  const { t, locale } = useI18n();
  const progress = variant === 'progress';
  const { values } = series;
  const error =
    progress && (values.length > 1 || values.some(n => n !== null && (n < 0 || n > 100)))
      ? 'Progress needs one percentage between 0 and 100.'
      : undefined;
  const { frame, rows, min, max, fallback } = useChartData({ ...props, series: [series] }, error);
  if (fallback) return fallback;
  const { y } = scaleFor(min, max);
  const latest = rows[rows.length - 1]!;
  const x = (i: number) => (100 * (i + 0.5)) / values.length + '%';
  return (
    <ChartFrame {...frame} tableSummary={collapsibleTable ? t('Chart data table') : undefined}>
      <div className="genux-tiny-latest">
        <span>{latest.label}</span>
        <strong>
          {progress
            ? new Intl.NumberFormat(locale, {
                style: 'percent',
                maximumSignificantDigits: 17,
              }).format(values[0]! / 100)
            : latest.cells[0]}
        </strong>
      </div>
      {progress ? (
        <progress
          className="genux-tiny-progress"
          aria-label={props.title}
          value={values[0]!}
          max={100}
        />
      ) : (
        <svg className="genux-tiny-plot" aria-hidden="true" focusable="false">
          {variant === 'area' && (
            <svg
              viewBox="0 0 100 100"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
              data-series-style="0"
            >
              {areaRuns(values, y).map((d, i) => (
                <path key={i} className="genux-area-fill" d={d} />
              ))}
            </svg>
          )}
          <line className="genux-chart-baseline" x1="0" x2="100%" y1={y(0) + '%'} y2={y(0) + '%'} />
          {values.map((v, i) => {
            if (v === null) return null;
            const prev = values[i - 1];
            const py = y(v);
            if (variant === 'column')
              return (
                <rect
                  key={i}
                  className="genux-tiny-column"
                  x={(100 * (i + 0.18)) / values.length + '%'}
                  width={64 / values.length + '%'}
                  y={Math.min(y(0), py) + '%'}
                  height={Math.abs(y(0) - py) + '%'}
                />
              );
            return (
              <g key={i} className="genux-tiny-segment">
                {prev != null && <line x1={x(i - 1)} x2={x(i)} y1={y(prev) + '%'} y2={py + '%'} />}
                {(values[i + 1] == null || prev == null) && (
                  <circle cx={x(i)} cy={py + '%'} r="3" />
                )}
              </g>
            );
          })}
        </svg>
      )}
    </ChartFrame>
  );
}
