import { useId, useState, type CSSProperties } from 'react';
import ChartFrame from './ChartFrame';
import { useI18n } from './useI18n';
import {
  areaRuns,
  scaleFor,
  useChartData,
  type ChartProps,
  type TrendOptions,
  type ChartSeries,
} from './ChartData';

function Mark({ index }: { index: number }) {
  switch (index % 4) {
    case 1:
      return <rect x="-4" y="-4" width="8" height="8" rx="1" />;
    case 2:
      return <path d="M0 -5 L5 0 L0 5 L-5 0Z" />;
    case 3:
      return <path d="M0 -5 L5 4 L-5 4Z" />;
    default:
      return <circle r="4" />;
  }
}
function SymbolKey({ index }: { index: number }) {
  return (
    <svg
      className="genux-line-symbol"
      data-series-style={index % 4}
      width="36"
      height="16"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="8" x2="36" y2="8" />
      <g transform="translate(18 8)">
        <Mark index={index} />
      </g>
    </svg>
  );
}

function Axis({
  scale: { ticks, y },
  right = false,
}: {
  scale: ReturnType<typeof scaleFor>;
  right?: boolean;
}) {
  const { locale } = useI18n();
  const compact = ticks.some(n => Math.abs(n) >= 100000 || (n !== 0 && Math.abs(n) < 0.001));
  const tickFormat = new Intl.NumberFormat(
    locale,
    compact
      ? { notation: 'scientific', maximumSignificantDigits: 3 }
      : { maximumSignificantDigits: 6 },
  );
  return (
    <div className="genux-line-axis" data-right={right} aria-hidden="true">
      {ticks.map((tick, i) => (
        <span key={i} style={{ top: y(tick) + '%' }}>
          {tickFormat.format(tick)}
        </span>
      ))}
    </div>
  );
}

// Keep a shared zero line even when just one of the two units crosses zero.
function unitScale(series: ChartSeries, min: number, max: number) {
  let extent = 0;
  for (const v of series.values) if (v !== null) extent = Math.max(extent, Math.abs(v));
  extent ||= 1;
  return scaleFor(min < 0 ? -extent : 0, max > 0 ? extent : 0);
}

export default function ChartTrend(
  props: ChartProps & TrendOptions & { variant: 'line' | 'area' | 'dual' },
) {
  const { categories, series, variant } = props;
  const { t } = useI18n();
  const step = props.interpolation === 'step';
  const dual = variant === 'dual';
  const { frame, rows, min, max, fallback } = useChartData(props);
  const group = useId();
  const [selected, setSelected] = useState(0);
  const active = Math.min(selected, categories.length - 1);

  if (fallback) return fallback;
  const left = dual ? unitScale(series[0]!, min, max) : scaleFor(min, max);
  const right = dual ? unitScale(series[1]!, min, max) : undefined;
  const { ticks, y } = left;
  const lineY = right?.y ?? y;
  const x = (index: number) => ((index + 0.5) / categories.length) * 100 + '%';
  const layout = { '--genux-chart-categories': categories.length } as CSSProperties;

  const legend = series.map(({ id, label }, i) => ({
    id,
    label: dual ? t(i === 0 ? 'Left axis · {label}' : 'Right axis · {label}', { label }) : label,
    symbol:
      dual && i === 0 ? (
        <svg className="genux-dual-key" width="24" height="16" aria-hidden="true">
          <rect x="2" y="1" width="20" height="14" />
        </svg>
      ) : (
        <SymbolKey index={i} />
      ),
  }));
  const plot = (
    <div className="genux-chart-plot-scroll genux-line-scroll">
      <div className="genux-line-grid" style={layout}>
        {!dual && <Axis scale={left} />}
        <svg className="genux-line-plot" aria-hidden="true" focusable="false">
          {ticks.map((tick, i) => (
            <line
              key={i}
              x1="0"
              x2="100%"
              y1={y(tick) + '%'}
              y2={y(tick) + '%'}
              className={tick === 0 ? 'genux-chart-baseline' : 'genux-chart-gridline'}
            />
          ))}

          {variant === 'area' && (
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              {series.map((item, i) => (
                <g key={item.id} data-series-style={i % 4}>
                  {areaRuns(item.values, y, step).map((d, j) => (
                    <path key={j} className="genux-area-fill" d={d} />
                  ))}
                </g>
              ))}
            </svg>
          )}
          {dual &&
            series[0]!.values.map((value, i) =>
              value === null ? null : (
                <rect
                  key={i}
                  className="genux-dual-column"
                  x={(100 * (i + 0.2)) / categories.length + '%'}
                  width={60 / categories.length + '%'}
                  y={Math.min(y(0), y(value)) + '%'}
                  height={Math.abs(y(0) - y(value)) + '%'}
                />
              ),
            )}
          <line className="genux-line-guide" x1={x(active)} x2={x(active)} y1="0" y2="100%" />
          {series.map((item, j) =>
            dual && j === 0 ? null : (
              <g key={item.id} className="genux-line-series" data-series-style={j % 4}>
                {item.values.map((n, i) => {
                  const previous = item.values[i - 1];
                  return previous == null || n === null ? null : step ? (
                    <g key={i}>
                      <line
                        x1={x(i - 1)}
                        y1={lineY(previous) + '%'}
                        x2={x(i)}
                        y2={lineY(previous) + '%'}
                      />
                      <line x1={x(i)} y1={lineY(previous) + '%'} x2={x(i)} y2={lineY(n) + '%'} />
                    </g>
                  ) : (
                    <line
                      key={i}
                      x1={x(i - 1)}
                      y1={lineY(previous) + '%'}
                      x2={x(i)}
                      y2={lineY(n) + '%'}
                    />
                  );
                })}
                {item.values.map((n, i) =>
                  n === null ||
                  (props.markers === 'selected' &&
                    i !== active &&
                    (item.values[i - 1] != null || item.values[i + 1] != null)) ? null : (
                    <svg
                      className="genux-line-point"
                      key={i}
                      x={x(i)}
                      y={lineY(n) + '%'}
                      width="1"
                      height="1"
                      overflow="visible"
                    >
                      {i === active && <circle className="genux-line-halo" r="8" />}
                      <Mark index={j} />
                    </svg>
                  ),
                )}
              </g>
            ),
          )}
        </svg>
        <div role="radiogroup" aria-label={t('Inspect a category')} className="genux-line-controls">
          {categories.map((category, i) => (
            <label key={i}>
              <input
                type="radio"
                name={group}
                checked={i === active}
                onChange={() => setSelected(i)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
  return (
    <ChartFrame {...frame} legend={legend}>
      {right ? (
        <div className="genux-dual-grid">
          <Axis scale={left} />
          {plot}
          <Axis scale={right} right />
        </div>
      ) : (
        plot
      )}
      <output className="genux-line-selection" aria-atomic="true">
        <strong>{categories[active]}</strong>
        {series.map((item, i) => (
          <span key={item.id}>
            {item.label} <b>{rows[active]!.cells[i]}</b>
          </span>
        ))}
      </output>
    </ChartFrame>
  );
}
