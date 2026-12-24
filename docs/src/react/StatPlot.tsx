import { useId, useState, type ReactNode, type CSSProperties, type ComponentProps } from 'react';
import ChartFrame from './ChartFrame';
import { useI18n } from './useI18n';

export type StatHeading = { title: string; description: string; emptyText?: string };
export type SampleGroup = { label: string; values: readonly number[] };
export const pct = (n: number) => n + '%';
export const center = (index: number, count: number) => (100 * (index + 0.5)) / count;

export function useStatFormat() {
  const { locale, t } = useI18n();
  const full = new Intl.NumberFormat(locale, { maximumSignificantDigits: 17 });
  const short = new Intl.NumberFormat(locale, { maximumSignificantDigits: 6 });
  const exp = new Intl.NumberFormat(locale, {
    notation: 'scientific',
    maximumSignificantDigits: 3,
  });
  return {
    t,
    number: (v: number) => full.format(v),
    tick: (v: number) =>
      (Math.abs(v) >= 100000 || (v !== 0 && Math.abs(v) < 0.001) ? exp : short).format(v),
  };
}

export function extentOf(values: readonly number[]) {
  let lo = Infinity,
    hi = -Infinity;
  for (const v of values) {
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  return { lo, hi };
}

// Interpolate from the endpoints without overflowing when signs differ.
export function between(lo: number, hi: number, f: number) {
  if (f === 0) return lo;
  if (f === 1) return hi;
  return lo < 0 && hi > 0 ? lo * (1 - f) + hi * f : lo + (hi - lo) * f;
}
export function statScale(lo: number, hi: number, steps = 4) {
  const range = hi - lo;
  const at = (v: number) =>
    lo === hi
      ? 50
      : 5 + 90 * (Number.isFinite(range) ? (v - lo) / range : (v / 2 - lo / 2) / (hi / 2 - lo / 2));
  const ticks = Array.from(
    new Set(Array.from({ length: steps + 1 }, (_, i) => between(lo, hi, i / steps))),
  );
  return { ticks, at, y: (v: number) => 100 - at(v) };
}

export function StatNotice({
  title,
  description,
  emptyText,
  issue,
}: StatHeading & { issue?: string }) {
  const { t } = useI18n();
  return (
    <ChartFrame title={title} description={description}>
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

type Frame = ComponentProps<typeof ChartFrame>;
type Props = StatHeading & {
  axis: string;
  scale: Pick<ReturnType<typeof statScale>, 'ticks' | 'y'>;
  table: NonNullable<Frame['table']>;
  legend?: Frame['legend'];
  horizontal?: { label: string; scale: ReturnType<typeof statScale> };
  minimum?: number;
  children: (active: number) => ReactNode;
};
export default function StatPlot({
  title,
  description,
  axis,
  scale,
  table,
  legend,
  horizontal,
  minimum = 64,
  children,
}: Props) {
  const { tick, t } = useStatFormat();
  const id = useId();
  const [choice, select] = useState(0);
  const count = table.rows.length;
  const active = Math.min(count - 1, choice);
  const row = table.rows[active]!;
  const layout = {
    '--genux-chart-categories': count,
    '--genux-stat-width': horizontal ? '12em' : count * minimum + 'px',
  } as CSSProperties;
  const controls = (
    <div
      role="radiogroup"
      aria-label={table.rowHeading}
      className="genux-line-controls genux-stat-controls"
    >
      {table.rows.map(({ label }, i) => (
        <label key={i}>
          <input type="radio" name={id} checked={active === i} onChange={() => select(i)} />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
  return (
    <ChartFrame title={title} description={description} table={table} legend={legend}>
      <div className="genux-stat" style={layout}>
        <div className="genux-stat-unit">{axis}</div>
        <div className="genux-stat-grid">
          <div className="genux-line-axis" aria-hidden="true">
            {scale.ticks.map((v, i) => (
              <span key={i} style={{ top: pct(scale.y(v)) }}>
                {tick(v)}
              </span>
            ))}
          </div>
          <div className="genux-chart-plot-scroll genux-stat-scroll">
            <div className="genux-stat-inner">
              <svg aria-hidden="true" focusable="false" className="genux-stat-plot">
                {scale.ticks.map((v, i) => (
                  <line
                    key={i}
                    className={v === 0 ? 'genux-chart-baseline' : 'genux-chart-gridline'}
                    x1="0"
                    x2="100%"
                    y1={pct(scale.y(v))}
                    y2={pct(scale.y(v))}
                  />
                ))}
                {!horizontal && (
                  <line
                    className="genux-line-guide"
                    x1={pct(center(active, count))}
                    x2={pct(center(active, count))}
                    y1="0"
                    y2="100%"
                  />
                )}
                {children(active)}
              </svg>
              {horizontal ? (
                <div className="genux-stat-x" aria-hidden="true">
                  {horizontal.scale.ticks.map((v, i) => (
                    <span key={i} style={{ left: pct(horizontal.scale.at(v)) }}>
                      {tick(v)}
                    </span>
                  ))}
                </div>
              ) : (
                controls
              )}
            </div>
          </div>
        </div>
        {horizontal && (
          <>
            <div className="genux-stat-unit">{horizontal.label}</div>
            <div className="genux-stat-picker">{controls}</div>
          </>
        )}
      </div>
      <output
        aria-atomic="true"
        aria-label={t('Selected observation')}
        className="genux-line-selection"
      >
        <strong>{row.label}</strong>
        {table.columns.map(({ id, label }, i) => (
          <span key={id}>
            {label} <b>{row.cells[i]}</b>
          </span>
        ))}
      </output>
    </ChartFrame>
  );
}
