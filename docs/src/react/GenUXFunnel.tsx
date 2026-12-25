import ChartShare, { useShareData, type GenUXChartPart } from './ChartShare';
import { useStatFormat } from './StatPlot';

export type GenUXFunnelStage = GenUXChartPart;

export type GenUXFunnelProps = {
  title: string;
  description: string;
  /** Stages in the order people pass through them, widest first. */
  stages: readonly GenUXFunnelStage[];
  stageLabel?: string;
  emptyText?: string;
};

/**
 * A funnel drawn from the supplied stage amounts. The shape is decorative: the amount, the share
 * of the first stage and the drop from the previous stage are all published as text, so the chart
 * never depends on comparing two trapezoid widths by eye.
 */
export default function GenUXFunnel({
  title,
  description,
  stages,
  stageLabel,
  emptyText,
}: GenUXFunnelProps) {
  const { number, t } = useStatFormat();
  const widest = Math.max(0, ...stages.map(stage => Math.abs(stage.value)));
  const first = stages[0]?.value ?? 0;
  // The share and the drop are the two readings a funnel exists for, so both become columns.
  const parts: readonly GenUXChartPart[] = stages.map((stage, index) => {
    const previous = stages[index - 1]?.value;
    const share = first ? (100 * stage.value) / first : 0;
    const drop = previous ? (100 * (previous - stage.value)) / previous : 0;
    return {
      ...stage,
      detail:
        stage.detail ??
        (index === 0
          ? t('{share}% of this stage reach the next one', {
              share: number(Math.round(share * 10) / 10),
            })
          : t('{share}% of the first stage · {drop}% lost since the previous stage', {
              share: number(Math.round(share * 10) / 10),
              drop: number(Math.round(drop * 10) / 10),
            })),
    };
  });
  const data = useShareData({
    title,
    description,
    parts,
    valueLabel: stageLabel,
    emptyText,
  });
  if (data.fallback || !data.table) return data.fallback;

  const band = 100 / stages.length;
  const half = (value: number) => (widest ? (45 * Math.abs(value)) / widest : 0);

  return (
    <ChartShare {...data.frame} table={data.table} stacked>
      {active => (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="genux-funnel-plot"
          aria-hidden="true"
          focusable="false"
        >
          {stages.map((stage, index) => {
            const top = index * band;
            const bottom = top + band * 0.88;
            const topHalf = half(stage.value);
            const nextHalf = half(stages[index + 1]?.value ?? stage.value);
            return (
              <polygon
                key={stage.id}
                className={
                  active === index ? 'genux-funnel-stage genux-funnel-active' : 'genux-funnel-stage'
                }
                points={[
                  `${50 - topHalf},${top}`,
                  `${50 + topHalf},${top}`,
                  `${50 + nextHalf},${bottom}`,
                  `${50 - nextHalf},${bottom}`,
                ].join(' ')}
              />
            );
          })}
        </svg>
      )}
    </ChartShare>
  );
}
