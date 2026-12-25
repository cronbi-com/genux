import { useId, useState } from 'react';
import ChartFrame from './ChartFrame';
import { useStatFormat } from './StatPlot';
import { useI18n } from './useI18n';

export type GenUXVennSet = {
  /** Stable id, unique across the sets. */
  id: string;
  label: string;
  /** The actual members. Region sizes are counted from these, never supplied separately. */
  items: readonly string[];
};

export type GenUXVennProps = {
  title: string;
  description: string;
  /** Two or three sets; more than three cannot be drawn honestly with circles. */
  sets: readonly GenUXVennSet[];
  emptyText?: string;
};

function invalid(sets: readonly GenUXVennSet[]) {
  if (sets.length > 3) return 'A circle diagram can show at most three sets.';
  const ids = new Set<string>();
  for (const set of sets) {
    if (typeof set.id !== 'string' || !set.id.trim() || ids.has(set.id))
      return 'Every set needs a unique id.';
    ids.add(set.id);
    if (typeof set.label !== 'string' || !set.label.trim()) return 'Every set needs a name.';
    if (!Array.isArray(set.items)) return 'Every set needs a list of members.';
  }
  return undefined;
}

/** Every non-empty combination of sets, with the members that belong to exactly that combination. */
function regions(sets: readonly GenUXVennSet[]) {
  const members = new Map<string, string[]>();
  for (const set of sets)
    for (const item of new Set(set.items)) {
      const belongs = members.get(item) ?? [];
      belongs.push(set.id);
      members.set(item, belongs);
    }
  const grouped = new Map<string, string[]>();
  for (const [item, belongs] of members) {
    const key = sets
      .filter(set => belongs.includes(set.id))
      .map(set => set.id)
      .join('+');
    grouped.set(key, [...(grouped.get(key) ?? []), item]);
  }
  return [...grouped.entries()]
    .map(([key, items]) => ({
      key,
      labels: key.split('+').map(id => sets.find(set => set.id === id)?.label ?? id),
      items: items.toSorted((a, b) => a.localeCompare(b)),
    }))
    .toSorted((a, b) => b.items.length - a.items.length || a.key.localeCompare(b.key));
}

// Two or three circles of one size; only the overlaps carry meaning, which the table publishes.
const PLACES = [
  [
    { cx: 38, cy: 50 },
    { cx: 62, cy: 50 },
  ],
  [
    { cx: 40, cy: 40 },
    { cx: 60, cy: 40 },
    { cx: 50, cy: 60 },
  ],
] as const;

/**
 * A Venn diagram counted from the actual members of each set. Every region publishes how many
 * members it holds and which they are, so an overlap is never a shape that has to be interpreted.
 */
export default function GenUXVenn({ title, description, sets, emptyText }: GenUXVennProps) {
  const { t } = useI18n();
  const { number } = useStatFormat();
  const id = useId();
  const [choice, select] = useState(0);
  const issue = invalid(sets);
  const parts = issue ? [] : regions(sets);
  const measured = !issue && sets.length >= 2 && parts.length > 0;
  const total = parts.reduce((sum, part) => sum + part.items.length, 0);

  const table = measured
    ? {
        rowHeading: t('Region'),
        columns: [
          { id: 'count', label: t('Members') },
          { id: 'share', label: t('Share') },
          { id: 'items', label: t('Who') },
        ],
        rows: parts.map(part => ({
          label:
            part.labels.length > 1
              ? t('Only in {sets}', { sets: part.labels.join(' and ') })
              : t('Only in {sets}', { sets: part.labels[0] ?? '' }),
          cells: [
            number(part.items.length),
            `${number(Math.round(((100 * part.items.length) / (total || 1)) * 10) / 10)}%`,
            part.items.join(', '),
          ],
        })),
      }
    : undefined;

  if (!measured)
    return (
      <ChartFrame title={title} description={description} table={table}>
        <div className="genux-line-state" role={issue ? 'alert' : 'status'}>
          {issue ? (
            <>
              <strong>{t('Chart data unavailable')}</strong>
              <span>{t(issue)}</span>
            </>
          ) : (
            (emptyText ?? t('No members recorded yet'))
          )}
        </div>
      </ChartFrame>
    );

  const places = PLACES[sets.length === 2 ? 0 : 1]!;
  const legend = sets.map((set, index) => ({
    id: set.id,
    label: t('{set}: {count} members', {
      set: set.label,
      count: number(new Set(set.items).size),
    }),
    symbol: <span className={`genux-venn-swatch genux-venn-swatch-${index}`} aria-hidden="true" />,
  }));
  const active = Math.min(parts.length - 1, Math.max(0, choice));
  const row = table!.rows[active]!;
  const activeIds = parts[active]?.key.split('+') ?? [];

  return (
    <ChartFrame title={title} description={description} legend={legend} table={table}>
      <div className="genux-relation">
        <div className="genux-relation-plot">
          <svg
            viewBox="0 0 100 100"
            className="genux-venn-plot"
            aria-hidden="true"
            focusable="false"
          >
            {sets.map((set, index) => (
              <circle
                key={set.id}
                cx={places[index]?.cx ?? 50}
                cy={places[index]?.cy ?? 50}
                r="24"
                className={[
                  'genux-venn-set',
                  `genux-venn-set-${index}`,
                  activeIds.includes(set.id) ? 'genux-venn-active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            ))}
          </svg>
        </div>
        <div
          role="radiogroup"
          aria-label={table!.rowHeading}
          className="genux-line-controls genux-relation-controls"
        >
          {table!.rows.map((item, index) => (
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
        <p role="status" aria-live="polite" aria-atomic="true" className="genux-relation-reading">
          {t('{part}: {values}', {
            part: row.label,
            values: table!.columns.map((c, i) => `${c.label} ${row.cells[i]}`).join(' · '),
          })}
        </p>
      </div>
    </ChartFrame>
  );
}
