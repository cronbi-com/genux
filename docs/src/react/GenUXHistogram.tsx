import StatPlot, {
  StatNotice,
  between,
  extentOf,
  pct,
  useStatFormat,
  type StatHeading,
} from './StatPlot';

export type GenUXHistogramProps = StatHeading & {
  values: readonly number[];
  label: string;
  bins?: number;
};

// Every interval includes its lower edge. Only the final interval includes its upper edge.
function frequencies(values: readonly number[], bins: number) {
  const { lo, hi } = extentOf(values);
  if (lo === hi) return [{ lo, hi, count: values.length }];
  // Use integer weights when both endpoints have a safe decimal representation.
  // For example, the midpoint of 0.1 and 0.5 must include 0.3 in the upper bin.
  let factor = 1;
  while (factor < 1e15 && (!Number.isInteger(lo * factor) || !Number.isInteger(hi * factor))) {
    factor *= 10;
  }
  const a = lo * factor,
    b = hi * factor;
  const exact =
    Number.isSafeInteger(a) &&
    Number.isSafeInteger(b) &&
    Number.isSafeInteger(bins * factor) &&
    Math.max(Math.abs(a), Math.abs(b)) * bins <= Number.MAX_SAFE_INTEGER &&
    a / factor === lo &&
    b / factor === hi;
  const edges = Array.from({ length: bins + 1 }, (_, i) =>
    exact ? (a * (bins - i) + b * i) / (bins * factor) : between(lo, hi, i / bins),
  );
  if (edges.some((edge, i) => i > 0 && edge <= edges[i - 1]!)) return [];
  const rows = edges.slice(0, -1).map((edge, i) => ({ lo: edge, hi: edges[i + 1]!, count: 0 }));
  for (const v of values) {
    let i = 0;
    while (i < bins - 1 && v >= edges[i + 1]!) i++;
    rows[i]!.count++;
  }
  return rows;
}

export default function GenUXHistogram({
  values,
  label,
  bins = 5,
  ...heading
}: GenUXHistogramProps) {
  const { t, number } = useStatFormat();
  if (!values.length) return <StatNotice {...heading} />;
  if (
    !label.trim() ||
    !Number.isInteger(bins) ||
    bins < 1 ||
    bins > 50 ||
    values.some(v => !Number.isFinite(v))
  )
    return (
      <StatNotice
        {...heading}
        issue="Use a unit label, finite measurements and 1 to 50 whole intervals."
      />
    );
  const data = frequencies(values, bins);
  if (!data.length)
    return <StatNotice {...heading} issue="Use fewer intervals for this numerical range." />;
  const count = data.length,
    top = Math.max(...data.map(r => r.count)),
    step = Math.ceil(top / 4);
  const ticks = Array.from({ length: Math.ceil(top / step) + 1 }, (_, i) => step * i);
  const y = (v: number) => 100 - (95 * v) / ticks[ticks.length - 1]!;
  const table = {
    rowHeading: label,
    columns: [{ id: 'count', label: t('Count') }],
    rows: data.map(({ lo, hi, count: n }, i) => ({
      label:
        lo === hi
          ? number(lo)
          : '[' + number(lo) + ', ' + number(hi) + (i === count - 1 ? ']' : ')'),
      cells: [number(n)],
    })),
  };
  return (
    <StatPlot {...heading} axis={t('Count')} scale={{ ticks, y }} table={table} minimum={84}>
      {active =>
        data.map((row, i) => (
          <rect
            key={i}
            className="genux-histogram-bin"
            data-active={i === active}
            x={pct((100 * i) / count)}
            width={pct(100 / count)}
            y={pct(y(row.count))}
            height={pct(100 - y(row.count))}
          />
        ))
      }
    </StatPlot>
  );
}
