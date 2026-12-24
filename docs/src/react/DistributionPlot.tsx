import StatPlot, {
  StatNotice,
  between,
  center,
  extentOf,
  pct,
  statScale,
  useStatFormat,
  type SampleGroup,
  type StatHeading,
} from './StatPlot';

export type DistributionProps = StatHeading & {
  showSamples?: boolean;
  unit: string;
  groups: readonly SampleGroup[];
};

function quartile(sorted: readonly number[], q: number) {
  const rank = (sorted.length - 1) * q;
  const left = Math.floor(rank);
  return between(sorted[left]!, sorted[Math.ceil(rank)]!, rank - left);
}

function summarize({ label, values }: SampleGroup) {
  const sorted = [...values].sort((a, b) => a - b);
  const q1 = quartile(sorted, 0.25),
    median = quartile(sorted, 0.5),
    q3 = quartile(sorted, 0.75);
  const margin = 1.5 * (q3 - q1);
  const inliers = sorted.filter(v => v >= q1 - margin && v <= q3 + margin);
  const outliers = sorted.filter(v => v < q1 - margin || v > q3 + margin);
  return {
    label,
    sorted,
    q1,
    median,
    q3,
    low: inliers[0]!,
    high: inliers[inliers.length - 1]!,
    outliers,
  };
}

// Gaussian KDE with Scott's one-dimensional bandwidth. Work in the unit interval
// and normalize each silhouette to its own peak. Suppress tails outside the sample.
function silhouette(
  values: readonly number[],
  y: (value: number) => number,
  cx: number,
  halfWidth: number,
  factor: number,
) {
  const lo = values[0]!,
    hi = values[values.length - 1]!;
  if (lo === hi) return null;
  const span = hi - lo;
  const unit = values.map(v =>
    Number.isFinite(span) ? (v - lo) / span : (v / 2 - lo / 2) / (hi / 2 - lo / 2),
  );
  const n = unit.length;
  const mean = unit.reduce((sum, v) => sum + v, 0) / n;
  const variance = unit.reduce((sum, v) => sum + (v - mean) ** 2, 0) / (n - 1);
  const bandwidth = Math.sqrt(variance) * n ** -0.2 * factor;
  const samples = Array.from({ length: 81 }, (_, i) => {
    const f = i / 80;
    const density = unit.reduce((sum, v) => sum + Math.exp(-0.5 * ((f - v) / bandwidth) ** 2), 0);
    return { level: y(between(lo, hi, f)), density };
  });
  const peak = Math.max(...samples.map(d => d.density));
  const side = (sign: number) =>
    samples.map(({ level, density }) => cx + (sign * halfWidth * density) / peak + ' ' + level);
  return 'M' + side(-1).concat(side(1).reverse()).join(' L') + ' Z';
}

export default function DistributionPlot({
  groups,
  unit,
  kind,
  showSamples = false,
  bandwidth = 1,
  ...heading
}: DistributionProps & { kind: 'box' | 'violin'; bandwidth?: 0.5 | 1 | 2 }) {
  const { t, number } = useStatFormat();
  if (!groups.length) return <StatNotice {...heading} />;
  if (
    !unit.trim() ||
    groups.some(g => !g.label.trim() || !g.values.length || g.values.some(v => !Number.isFinite(v)))
  )
    return (
      <StatNotice
        {...heading}
        issue="Provide a unit and at least one finite value per named group."
      />
    );
  const data = groups.map(summarize);
  const { lo, hi } = extentOf(data.flatMap(d => [d.sorted[0]!, d.sorted[d.sorted.length - 1]!]));
  const scale = statScale(lo, hi);
  const { y } = scale;
  const violin = kind === 'violin';
  const names = violin
    ? ['Sample size', 'Median', 'Minimum', 'Maximum', 'Measurements']
    : ['Lower whisker', 'Q1', 'Median', 'Q3', 'Upper whisker', 'Outliers'];
  if (showSamples && !violin) names.push('Measurements');
  const table = {
    rowHeading: t('Group'),
    columns: names.map(id => ({ id, label: t(id) })),
    rows: data.map(d => ({
      label: d.label,
      cells: violin
        ? [
            number(d.sorted.length),
            number(d.median),
            number(d.sorted[0]!),
            number(d.sorted[d.sorted.length - 1]!),
            d.sorted.map(number).join(' · '),
          ]
        : [
            number(d.low),
            number(d.q1),
            number(d.median),
            number(d.q3),
            number(d.high),
            d.outliers.length ? d.outliers.map(number).join(' · ') : t('None'),
            ...(showSamples ? [d.sorted.map(number).join(' · ')] : []),
          ],
    })),
  };
  return (
    <StatPlot {...heading} axis={unit} scale={scale} table={table} minimum={100}>
      {active =>
        data.map((d, i) => {
          const cx = center(i, data.length);
          const path = violin ? silhouette(d.sorted, y, cx, 32 / data.length, bandwidth) : null;
          const mid = pct(y(d.median));
          return (
            <g key={i} data-active={active === i} className="genux-distribution">
              {path && (
                <svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="none">
                  <path
                    className="genux-violin-density"
                    d={path}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}
              <svg x={pct(cx)} y="0" width="1" height="100%" overflow="visible">
                {!violin && (
                  <>
                    <line x1="0" x2="0" y1={pct(y(d.low))} y2={pct(y(d.high))} />
                    {[d.low, d.high].map((v, k) => (
                      <line key={k} x1="-10" x2="10" y1={pct(y(v))} y2={pct(y(v))} />
                    ))}
                    <rect x="-22" width="44" y={pct(y(d.q3))} height={pct(y(d.q1) - y(d.q3))} />
                    {d.outliers.map((v, k) => (
                      <circle key={k} className="genux-box-outlier" cy={pct(y(v))} r="4" />
                    ))}
                  </>
                )}
                {violin && (
                  <line
                    className="genux-stat-quartiles"
                    x1="0"
                    x2="0"
                    y1={pct(y(d.q3))}
                    y2={pct(y(d.q1))}
                  />
                )}
                {showSamples &&
                  d.sorted.map((v, index) => (
                    <circle
                      key={index}
                      className="genux-sample"
                      cx={violin ? 12 : 30}
                      cy={pct(y(v))}
                      r="3"
                    />
                  ))}
                {violin ? (
                  <circle className="genux-stat-median" cy={mid} r="5" />
                ) : (
                  <line className="genux-stat-median" x1="-22" x2="22" y1={mid} y2={mid} />
                )}
              </svg>
            </g>
          );
        })
      }
    </StatPlot>
  );
}
