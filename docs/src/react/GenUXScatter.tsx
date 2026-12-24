import StatPlot, {
  StatNotice,
  statScale,
  extentOf,
  pct,
  useStatFormat,
  type StatHeading,
} from './StatPlot';

export type GenUXScatterProps = StatHeading & {
  xLabel: string;
  yLabel: string;
  pointLabel?: string;
  points: readonly { label: string; x: number; y: number }[];
};
export default function GenUXScatter({
  points,
  xLabel,
  yLabel,
  pointLabel,
  ...heading
}: GenUXScatterProps) {
  const { t, number } = useStatFormat();
  if (!points.length) return <StatNotice {...heading} />;
  if (
    !xLabel.trim() ||
    !yLabel.trim() ||
    points.some(p => !p.label.trim() || !Number.isFinite(p.x) || !Number.isFinite(p.y))
  )
    return (
      <StatNotice
        {...heading}
        issue="Name both axes and supply a label and two finite coordinates per point."
      />
    );
  const xs = extentOf(points.map(p => p.x)),
    ys = extentOf(points.map(p => p.y));
  const x = statScale(xs.lo, xs.hi, 2),
    y = statScale(ys.lo, ys.hi);
  const table = {
    rowHeading: pointLabel ?? t('Observation'),
    columns: [
      { id: 'x', label: xLabel },
      { id: 'y', label: yLabel },
    ],
    rows: points.map(p => ({ label: p.label, cells: [number(p.x), number(p.y)] })),
  };
  return (
    <StatPlot
      {...heading}
      table={table}
      axis={yLabel}
      scale={y}
      horizontal={{ label: xLabel, scale: x }}
    >
      {active => {
        const pick = points[active]!;
        return (
          <>
            <line
              className="genux-line-guide"
              x1={pct(x.at(pick.x))}
              x2={pct(x.at(pick.x))}
              y1={pct(y.y(pick.y))}
              y2="100%"
            />
            {points.map((p, i) => (
              <circle
                className="genux-scatter-point"
                key={i}
                r="5"
                cx={pct(x.at(p.x))}
                cy={pct(y.y(p.y))}
              />
            ))}
            <circle
              className="genux-stat-ring"
              r="9"
              cx={pct(x.at(pick.x))}
              cy={pct(y.y(pick.y))}
            />
          </>
        );
      }}
    </StatPlot>
  );
}
