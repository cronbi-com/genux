import { useId, useState, type CSSProperties } from 'react';
import ChartFrame from './ChartFrame';
import { useI18n } from './useI18n';

export type GenUXLineSeries = {
  id: string;
  label: string;
  values: readonly (number | null)[];
};
export type GenUXLineProps = {
  title: string;
  description: string;
  categories: readonly string[];
  series: readonly GenUXLineSeries[];
  categoryLabel?: string;
  emptyText?: string;
};

function invalidData(categories: GenUXLineProps['categories'], series: GenUXLineProps['series']) {
  if (categories.some(c => !c.trim())) return 'Every category needs a name.';
  const ids = new Set<string>();
  for (const item of series) {
    if (!item.id.trim() || ids.has(item.id)) return 'Every series needs a unique id.';
    ids.add(item.id);
    if (!item.label.trim()) return 'Every series needs a name.';
    if (item.values.length !== categories.length)
      return 'Every series needs one value for each category.';
    for (const value of item.values) {
      if (value !== null && !Number.isFinite(value))
        return 'Use a finite number or null for every observation.';
    }
  }
}

// Select readable intervals and keep zero on the axis. Normalize before subtracting
// endpoints so two large values with opposite signs cannot overflow the range.
function scaleFor(min: number, max: number) {
  const extent = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const low = min / extent,
    high = max / extent;
  const raw = ((high - low || 1) / 4) * extent;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].map(n => power * n).find(s => s >= raw && s > 0 && Number.isFinite(s)) ??
    extent;
  const interval = step / extent;
  const first = Math.floor(low / interval);
  const last = Math.ceil((high || (!low ? 1 : 0)) / interval);
  const ticks = Array.from({ length: last - first + 1 }, (_, i) => {
    const n = last - i;
    return Number.isFinite(n * step) ? n * step : Math.sign(n) * extent;
  });
  const top = ticks[0]!,
    bottom = ticks[ticks.length - 1]!;
  const y = (value: number) =>
    (100 * (top / extent - value / extent)) / (top / extent - bottom / extent);
  return { ticks, y };
}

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

export default function GenUXLine({
  title,
  description,
  categories,
  series,
  categoryLabel,
  emptyText,
}: GenUXLineProps) {
  const { t, locale } = useI18n();
  const group = useId();
  const [selected, setSelected] = useState(0);
  const active = Math.min(selected, categories.length - 1);
  const issue = invalidData(categories, series);
  const label = categoryLabel ?? t('Category');
  const missing = t('Not recorded');
  const formatter = new Intl.NumberFormat(locale, { maximumSignificantDigits: 17 });
  const tickFormat = new Intl.NumberFormat(locale, { maximumSignificantDigits: 6 });
  const format = (n: number | null) => (n === null ? missing : formatter.format(n));
  const rows =
    issue || !series.length
      ? []
      : categories.map((category, i) => ({
          label: category,
          cells: series.map(s => format(s.values[i]!)),
        }));
  const table = rows.length ? { rowHeading: label, columns: series, rows } : undefined;
  let min = 0,
    max = 0,
    measured = false;
  if (!issue)
    for (const item of series)
      for (const n of item.values) {
        if (n === null) continue;
        measured = true;
        min = Math.min(min, n);
        max = Math.max(max, n);
      }
  if (issue || !measured) {
    return (
      <ChartFrame title={title} description={description} table={table}>
        <div className="genux-line-state" role={issue ? 'alert' : 'status'}>
          {issue ? (
            <>
              <strong>{t('Chart data unavailable')}</strong>
              <span>{t(issue)}</span>
            </>
          ) : (
            (emptyText ?? t('No observations yet'))
          )}
        </div>
      </ChartFrame>
    );
  }
  const { ticks, y } = scaleFor(min, max);
  const x = (index: number) => ((index + 0.5) / categories.length) * 100 + '%';
  const layout = { '--genux-chart-categories': categories.length } as CSSProperties;
  const legend = series.map(({ id, label: seriesLabel }, i) => ({
    id,
    label: seriesLabel,
    symbol: <SymbolKey index={i} />,
  }));
  return (
    <ChartFrame title={title} description={description} legend={legend} table={table}>
      <div className="genux-chart-plot-scroll genux-line-scroll">
        <div className="genux-line-grid" style={layout}>
          <div className="genux-line-axis" aria-hidden="true">
            {ticks.map((tick, i) => (
              <span key={i} style={{ top: y(tick) + '%' }}>
                {tickFormat.format(tick)}
              </span>
            ))}
          </div>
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
            <line className="genux-line-guide" x1={x(active)} x2={x(active)} y1="0" y2="100%" />
            {series.map((item, j) => (
              <g key={item.id} className="genux-line-series" data-series-style={j % 4}>
                {item.values.map((n, i) => {
                  const previous = item.values[i - 1];
                  return previous == null || n === null ? null : (
                    <line key={i} x1={x(i - 1)} y1={y(previous) + '%'} x2={x(i)} y2={y(n) + '%'} />
                  );
                })}
                {item.values.map((n, i) =>
                  n === null ? null : (
                    <svg
                      className="genux-line-point"
                      key={i}
                      x={x(i)}
                      y={y(n) + '%'}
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
            ))}
          </svg>
          <div
            role="radiogroup"
            aria-label={t('Inspect a category')}
            className="genux-line-controls"
          >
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
