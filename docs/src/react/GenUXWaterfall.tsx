import ChartShare, { useShareData, type GenUXChartPart } from './ChartShare';
import { useStatFormat } from './StatPlot';

export type GenUXWaterfallStep = GenUXChartPart;

export type GenUXWaterfallProps = {
  title: string;
  description: string;
  /** Steps in the order they happen. A rise is positive, a fall is negative. */
  steps: readonly GenUXWaterfallStep[];
  /** Where the running total starts. */
  start?: number;
  stepLabel?: string;
  totalLabel?: string;
  emptyText?: string;
};

/**
 * A waterfall drawn from the supplied rises and falls. Each step is published with the running
 * total it produces, and the closing total is a row of its own, so the chart never asks anyone to
 * add floating bars by eye.
 */
export default function GenUXWaterfall({
  title,
  description,
  steps,
  start = 0,
  stepLabel,
  totalLabel,
  emptyText,
}: GenUXWaterfallProps) {
  const { number, t } = useStatFormat();
  // The running total is the second reading a waterfall exists for, so it becomes a column.
  let running = start;
  const spans = steps.map(step => {
    const from = running;
    running += step.value;
    return { step, from, to: running };
  });
  const closing = running;
  const parts: readonly GenUXChartPart[] = [
    ...spans.map(({ step, to }) => ({ ...step, counterValue: to })),
    {
      id: 'genux-waterfall-total',
      label: totalLabel ?? t('Closing total'),
      value: closing,
      counterValue: closing,
      detail: t('The sum of every step, starting from {start}', { start: number(start) }),
    },
  ];
  const data = useShareData({
    title,
    description,
    parts,
    valueLabel: stepLabel,
    counterLabel: t('Running total'),
    emptyText,
  });
  if (data.fallback || !data.table) return data.fallback;

  const values = [start, closing, ...spans.flatMap(({ from, to }) => [from, to])];
  const low = Math.min(...values);
  const high = Math.max(...values);
  const span = high - low || 1;
  const y = (value: number) => 95 - (90 * (value - low)) / span;
  const slot = 100 / parts.length;

  return (
    <ChartShare {...data.frame} table={data.table}>
      {active => (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="genux-waterfall-plot"
          aria-hidden="true"
          focusable="false"
        >
          <line className="genux-waterfall-base" x1="0" x2="100" y1={y(start)} y2={y(start)} />
          {parts.map((part, index) => {
            const span = spans[index];
            const from = span ? span.from : start;
            const to = span ? span.to : closing;
            const top = Math.min(y(from), y(to));
            const height = Math.max(0.8, Math.abs(y(from) - y(to)));
            const rise = to >= from;
            return (
              <rect
                key={part.id}
                x={index * slot + slot * 0.2}
                width={slot * 0.6}
                y={top}
                height={height}
                className={[
                  'genux-waterfall-step',
                  rise ? 'genux-waterfall-rise' : 'genux-waterfall-fall',
                  span ? '' : 'genux-waterfall-total',
                  active === index ? 'genux-waterfall-active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            );
          })}
        </svg>
      )}
    </ChartShare>
  );
}
