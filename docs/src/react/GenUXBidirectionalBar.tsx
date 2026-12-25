import ChartShare, { useShareData, type GenUXChartPart } from './ChartShare';
import { useStatFormat } from './StatPlot';

export type GenUXBidirectionalRow = GenUXChartPart & { counterValue: number };

export type GenUXBidirectionalBarProps = {
  title: string;
  description: string;
  /** One row per category, with the amount on each side. */
  rows: readonly GenUXBidirectionalRow[];
  /** Name of the side drawn to the left. */
  leftLabel: string;
  /** Name of the side drawn to the right. */
  rightLabel: string;
  emptyText?: string;
};

/**
 * Two opposing bars around a shared centre line. Both sides use the same scale, so the comparison
 * is honest, and each row publishes both amounts and their difference as text.
 */
export default function GenUXBidirectionalBar({
  title,
  description,
  rows,
  leftLabel,
  rightLabel,
  emptyText,
}: GenUXBidirectionalBarProps) {
  const { number, t } = useStatFormat();
  const parts: readonly GenUXChartPart[] = rows.map(row => {
    const gap = row.value - row.counterValue;
    return {
      ...row,
      detail:
        row.detail ??
        (gap === 0
          ? t('Both sides are equal')
          : gap > 0
            ? t('{side} leads by {gap}', { side: leftLabel, gap: number(Math.abs(gap)) })
            : t('{side} leads by {gap}', { side: rightLabel, gap: number(Math.abs(gap)) })),
    };
  });
  const data = useShareData({
    title,
    description,
    parts,
    valueLabel: leftLabel,
    counterLabel: rightLabel,
    emptyText,
  });
  if (data.fallback || !data.table) return data.fallback;

  // One shared extent keeps the two sides comparable; a per-side scale would mislead.
  const widest = Math.max(
    0,
    ...rows.flatMap(row => [Math.abs(row.value), Math.abs(row.counterValue)]),
  );
  const reach = (value: number) => (widest ? (48 * Math.abs(value)) / widest : 0);
  const rowHeight = 100 / rows.length;
  const legend = [
    {
      id: 'left',
      label: leftLabel,
      symbol: <span className="genux-bidi-swatch-left" aria-hidden="true" />,
    },
    {
      id: 'right',
      label: rightLabel,
      symbol: <span className="genux-bidi-swatch-right" aria-hidden="true" />,
    },
  ];

  return (
    <ChartShare {...data.frame} table={data.table} legend={legend} stacked>
      {active => (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="genux-bidi-plot"
          aria-hidden="true"
          focusable="false"
        >
          <line className="genux-bidi-axis" x1="50" x2="50" y1="0" y2="100" />
          {rows.map((row, index) => {
            const top = index * rowHeight + rowHeight * 0.15;
            const height = rowHeight * 0.7;
            const left = reach(row.value);
            const right = reach(row.counterValue);
            const state = active === index ? ' genux-bidi-active' : '';
            return (
              <g key={row.id}>
                <rect
                  className={'genux-bidi-left' + state}
                  x={50 - left}
                  width={left}
                  y={top}
                  height={height}
                />
                <rect
                  className={'genux-bidi-right' + state}
                  x="50"
                  width={right}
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
