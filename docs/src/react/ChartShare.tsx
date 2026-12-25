import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import ChartFrame from './ChartFrame';
import { useStatFormat } from './StatPlot';
import { useI18n } from './useI18n';

/**
 * Shared base for the part-to-whole and comparison charts: one named part per row, an optional
 * target and an optional opposing value. The drawing is decorative; the readable table, the
 * validation and the announced selection live here so every chart of this family behaves alike.
 */
export type GenUXChartPart = {
  /** Stable id, unique across the parts. */
  id: string;
  label: string;
  /** The measured amount. A negative amount is allowed where the shape has a direction. */
  value: number;
  /** Optional goal for this part, drawn as a marker rather than a second bar. */
  target?: number;
  /** Optional opposing amount for a two-sided comparison. */
  counterValue?: number;
  /** One short line of context; never the only carrier of meaning. */
  detail?: string;
};

export type ChartShareProps = {
  title: string;
  description: string;
  parts: readonly GenUXChartPart[];
  /** Column heading of the measured amount. */
  valueLabel?: string;
  /** Column heading of the opposing amount, when the chart has one. */
  counterLabel?: string;
  /** Column heading of the goal, when the chart has one. */
  targetLabel?: string;
  emptyText?: string;
};

function invalid(parts: readonly GenUXChartPart[]) {
  const ids = new Set<string>();
  for (const part of parts) {
    if (typeof part.id !== 'string' || !part.id.trim() || ids.has(part.id))
      return 'Every part needs a unique id.';
    ids.add(part.id);
    if (typeof part.label !== 'string' || !part.label.trim()) return 'Every part needs a name.';
    for (const amount of [part.value, part.target, part.counterValue])
      if (amount !== undefined && !Number.isFinite(amount))
        return 'Use a finite number for every amount.';
  }
}

/** Validation, the readable table and the empty presentation, shared by this chart family. */
export function useShareData({
  title,
  description,
  parts,
  valueLabel,
  counterLabel,
  targetLabel,
  emptyText,
}: ChartShareProps) {
  const { t } = useI18n();
  const { number } = useStatFormat();
  const issue = invalid(parts);
  const measured = !issue && parts.length > 0;
  const columns = [
    { id: 'value', label: valueLabel ?? t('Amount') },
    ...(counterLabel ? [{ id: 'counter', label: counterLabel }] : []),
    ...(targetLabel ? [{ id: 'target', label: targetLabel }] : []),
    ...(parts.some(part => part.detail) ? [{ id: 'detail', label: t('Note') }] : []),
  ];
  const missing = t('Not recorded');
  const table = measured
    ? {
        rowHeading: t('Part'),
        columns,
        rows: parts.map(part => ({
          label: part.label,
          cells: columns.map(column =>
            column.id === 'value'
              ? number(part.value)
              : column.id === 'counter'
                ? part.counterValue === undefined
                  ? missing
                  : number(part.counterValue)
                : column.id === 'target'
                  ? part.target === undefined
                    ? missing
                    : number(part.target)
                  : (part.detail ?? missing),
          ),
        })),
      }
    : undefined;

  const fallback =
    issue || !measured ? (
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
    ) : null;

  return { frame: { title, description, table }, table, fallback };
}

type PlotProps = {
  title: string;
  description: string;
  table: NonNullable<ReturnType<typeof useShareData>['table']>;
  legend?: readonly { id: string; label: string; symbol: ReactNode }[];
  /** Smallest comfortable width per part before the plot scrolls inside its own box. */
  minimum?: number;
  /** A vertical family stacks its parts instead of placing them side by side. */
  stacked?: boolean;
  children: (active: number) => ReactNode;
};

/**
 * Presentation shell: a scrollable plot area, one radio per part so the drawing can be explored
 * from the keyboard, and the same accessible table every chart of this family publishes.
 */
export default function ChartShare({
  title,
  description,
  table,
  legend,
  minimum = 72,
  stacked = false,
  children,
}: PlotProps) {
  const { t } = useI18n();
  const id = useId();
  const [choice, select] = useState(0);
  const count = table.rows.length;
  const active = Math.min(count - 1, Math.max(0, choice));
  const row = table.rows[active]!;
  const layout = {
    '--genux-chart-categories': count,
    '--genux-share-width': stacked ? '100%' : count * minimum + 'px',
  } as CSSProperties;

  return (
    <ChartFrame title={title} description={description} legend={legend} table={table}>
      <div className="genux-share" style={layout}>
        <div className="genux-share-plot">{children(active)}</div>
        <div
          role="radiogroup"
          aria-label={table.rowHeading}
          className="genux-line-controls genux-share-controls"
        >
          {table.rows.map((item, index) => (
            <label key={item.label}>
              <input
                type="radio"
                name={id}
                checked={active === index}
                onChange={() => select(index)}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="genux-share-reading">
          {t('{part}: {values}', {
            part: row.label,
            values: table.columns.map((c, i) => `${c.label} ${row.cells[i]}`).join(' · '),
          })}
        </p>
      </div>
    </ChartFrame>
  );
}
