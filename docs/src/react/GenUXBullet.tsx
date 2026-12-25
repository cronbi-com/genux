import ChartShare, { useShareData, type GenUXChartPart } from './ChartShare';
import { useStatFormat } from './StatPlot';

export type GenUXBulletMeasure = GenUXChartPart & { target: number };

export type GenUXBulletProps = {
  title: string;
  description: string;
  /** One row per measure; each carries what happened and what was aimed at. */
  measures: readonly GenUXBulletMeasure[];
  /** Shared qualitative bands, lowest first, as upper bounds on the same scale. */
  bands?: readonly { label: string; upTo: number }[];
  valueLabel?: string;
  targetLabel?: string;
  emptyText?: string;
};

/**
 * A bullet chart: what happened against what was aimed at, on one shared scale. The gap to the
 * target is published as text and as a share, so the reading never depends on judging how far a
 * bar sits from a thin marker.
 */
export default function GenUXBullet({
  title,
  description,
  measures,
  bands,
  valueLabel,
  targetLabel,
  emptyText,
}: GenUXBulletProps) {
  const { number, t } = useStatFormat();
  const parts: readonly GenUXChartPart[] = measures.map(measure => {
    const gap = measure.value - measure.target;
    const share = measure.target ? (100 * measure.value) / measure.target : 0;
    return {
      ...measure,
      detail:
        measure.detail ??
        (gap >= 0
          ? t('{share}% of the target · {gap} above it', {
              share: number(Math.round(share * 10) / 10),
              gap: number(Math.abs(gap)),
            })
          : t('{share}% of the target · {gap} short', {
              share: number(Math.round(share * 10) / 10),
              gap: number(Math.abs(gap)),
            })),
    };
  });
  const data = useShareData({
    title,
    description,
    parts,
    valueLabel,
    targetLabel: targetLabel ?? t('Target'),
    emptyText,
  });
  if (data.fallback || !data.table) return data.fallback;

  const high = Math.max(
    0,
    ...measures.flatMap(measure => [measure.value, measure.target]),
    ...(bands ?? []).map(band => band.upTo),
  );
  const scale = (value: number) => (high ? (100 * value) / high : 0);
  const rowHeight = 100 / measures.length;
  const legend = bands?.map(band => ({
    id: band.label,
    label: t('{band} up to {upTo}', { band: band.label, upTo: number(band.upTo) }),
    symbol: <span className="genux-bullet-swatch" aria-hidden="true" />,
  }));

  return (
    <ChartShare {...data.frame} table={data.table} legend={legend} stacked>
      {active => (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="genux-bullet-plot"
          aria-hidden="true"
          focusable="false"
        >
          {measures.map((measure, index) => {
            const top = index * rowHeight;
            const height = rowHeight * 0.7;
            return (
              <g
                key={measure.id}
                className={
                  active === index ? 'genux-bullet-row genux-bullet-active' : 'genux-bullet-row'
                }
              >
                {(bands ?? []).map((band, bandIndex) => (
                  <rect
                    key={band.label}
                    className="genux-bullet-band"
                    x={bandIndex ? scale(bands![bandIndex - 1]!.upTo) : 0}
                    width={Math.max(
                      0,
                      scale(band.upTo) - (bandIndex ? scale(bands![bandIndex - 1]!.upTo) : 0),
                    )}
                    y={top}
                    height={height}
                    opacity={0.25 + 0.2 * bandIndex}
                  />
                ))}
                <rect
                  className="genux-bullet-value"
                  x="0"
                  width={Math.max(0, scale(measure.value))}
                  y={top + height * 0.3}
                  height={height * 0.4}
                />
                <rect
                  className="genux-bullet-target"
                  x={Math.max(0, scale(measure.target) - 0.6)}
                  width="1.2"
                  y={top}
                  height={height}
                />
              </g>
            );
          })}
        </svg>
      )}
    </ChartShare>
  );
}
