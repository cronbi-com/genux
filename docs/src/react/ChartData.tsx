import ChartFrame from './ChartFrame';
import { useI18n } from './useI18n';
export type ChartSeries = {
  id: string;
  label: string;
  values: readonly (number | null)[];
};
export type TrendOptions = { interpolation?: 'linear' | 'step'; markers?: 'all' | 'selected' };
export type ChartProps = {
  title: string;
  description: string;
  categories: readonly string[];
  series: readonly ChartSeries[];
  categoryLabel?: string;
  emptyText?: string;
};

function invalidData(categories: ChartProps['categories'], series: ChartProps['series']) {
  if (categories.some(c => typeof c !== 'string' || !c.trim()))
    return 'Every category needs a name.';
  const ids = new Set<string>();
  for (const item of series) {
    if (typeof item.id !== 'string' || !item.id.trim() || ids.has(item.id))
      return 'Every series needs a unique id.';
    ids.add(item.id);
    if (typeof item.label !== 'string' || !item.label.trim()) return 'Every series needs a name.';
    if (!Array.isArray(item.values) || item.values.length !== categories.length)
      return 'Every series needs one value for each category.';
    for (const value of item.values) {
      if (value !== null && !Number.isFinite(value))
        return 'Use a finite number or null for every observation.';
    }
  }
}

// Select readable intervals and keep zero on the axis. Normalize before subtracting
// endpoints so two large values with opposite signs cannot overflow the range.
export function scaleFor(min: number, max: number) {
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

export function useChartData(
  { title, description, categories, series, categoryLabel, emptyText }: ChartProps,
  problem?: string,
) {
  const { t, locale } = useI18n();
  const issue = problem ?? invalidData(categories, series);
  const label = categoryLabel ?? t('Category');
  const missing = t('Not recorded');
  const formatter = new Intl.NumberFormat(locale, { maximumSignificantDigits: 17 });

  const format = (n: number | null) => (n === null ? missing : formatter.format(n));
  const rows =
    issue || !series.length
      ? []
      : categories.map((category, i) => ({
          label: category,
          cells: series.map(s => format(s.values[i] ?? null)),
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

  const frame = { title, description, table };
  const fallback =
    issue || !measured ? (
      <ChartFrame {...frame}>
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
    ) : null;
  return { frame, rows, min, max, fallback };
}

// Each run closes independently against zero. Never shade across an unknown interval.
export function areaRuns(values: ChartSeries['values'], y: (v: number) => number, step = false) {
  const paths: string[] = [];
  let start = -1;
  const x = (i: number) => (100 * (i + 0.5)) / values.length;
  let path = '';
  values.forEach((value, i) => {
    if (value === null) return;
    if (start < 0) {
      start = i;
      path = 'M' + x(i) + ' ' + y(0);
    }
    if (step && i > start) path += ' L' + x(i) + ' ' + y(values[i - 1]!);
    path += ' L' + x(i) + ' ' + y(value);
    if (values[i + 1] == null) {
      if (i > start) paths.push(path + ' L' + x(i) + ' ' + y(0) + ' Z');
      start = -1;
    }
  });
  return paths;
}
