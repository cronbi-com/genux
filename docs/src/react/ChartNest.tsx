import { useId, useState, type ReactNode } from 'react';
import ChartFrame from './ChartFrame';
import { useStatFormat } from './StatPlot';
import { useI18n } from './useI18n';

/**
 * Shared base for the hierarchy charts: a tree of named parts where a leaf carries an amount and a
 * branch is the sum of its children. The drawing is decorative; the readable table, the validation
 * and the announced reading live here so Treemap, Sunburst and CirclePacking behave alike.
 */
export type GenUXChartNode = {
  /** Stable id, unique across the whole tree. */
  id: string;
  label: string;
  /** Amount of a leaf. A branch derives its amount from its children. */
  value?: number;
  /** One short line of context; never the only carrier of meaning. */
  detail?: string;
  children?: readonly GenUXChartNode[];
};

export type NestRow = {
  id: string;
  label: string;
  /** Labels from the root to this node. */
  trail: readonly string[];
  depth: number;
  value: number;
  /** Share of the whole tree, in percent. */
  share: number;
  detail?: string;
  leaf: boolean;
};

function invalid(nodes: readonly GenUXChartNode[], seen = new Set<string>()): string | undefined {
  for (const node of nodes) {
    if (typeof node.id !== 'string' || !node.id.trim() || seen.has(node.id))
      return 'Every node needs a unique id.';
    seen.add(node.id);
    if (typeof node.label !== 'string' || !node.label.trim()) return 'Every node needs a name.';
    if (node.children?.length) {
      const inside = invalid(node.children, seen);
      if (inside) return inside;
    } else {
      if (!Number.isFinite(node.value)) return 'Every leaf needs a finite amount.';
      if ((node.value ?? 0) < 0) return 'An area cannot show a negative amount.';
    }
  }
}

/** Amount of one node: its own for a leaf, the sum of its children for a branch. */
export function nodeTotal(node: GenUXChartNode): number {
  return node.children?.length
    ? node.children.reduce((sum, child) => sum + nodeTotal(child), 0)
    : (node.value ?? 0);
}

function flatten(
  nodes: readonly GenUXChartNode[],
  total: number,
  trail: readonly string[] = [],
  depth = 0,
): NestRow[] {
  return nodes.flatMap(node => {
    const value = nodeTotal(node);
    const row: NestRow = {
      id: node.id,
      label: node.label,
      trail: [...trail, node.label],
      depth,
      value,
      share: total ? (100 * value) / total : 0,
      detail: node.detail,
      leaf: !node.children?.length,
    };
    return [row, ...flatten(node.children ?? [], total, row.trail, depth + 1)];
  });
}

export type ChartNestProps = {
  title: string;
  description: string;
  nodes: readonly GenUXChartNode[];
  valueLabel?: string;
  emptyText?: string;
};

/** Validation, the flattened table and the empty presentation, shared by the hierarchy charts. */
export function useNestData({ title, description, nodes, valueLabel, emptyText }: ChartNestProps) {
  const { t } = useI18n();
  const { number } = useStatFormat();
  const issue = invalid(nodes);
  const total = issue ? 0 : nodes.reduce((sum, node) => sum + nodeTotal(node), 0);
  const measured = !issue && nodes.length > 0 && total > 0;
  const rows = measured ? flatten(nodes, total) : [];
  const columns = [
    { id: 'value', label: valueLabel ?? t('Amount') },
    { id: 'share', label: t('Share') },
    ...(rows.some(row => row.detail) ? [{ id: 'detail', label: t('Note') }] : []),
  ];
  const table = measured
    ? {
        rowHeading: t('Part'),
        columns,
        rows: rows.map(row => ({
          // The trail keeps repeated leaf names apart in a flat table.
          label: row.trail.join(' / '),
          cells: columns.map(column =>
            column.id === 'value'
              ? number(row.value)
              : column.id === 'share'
                ? `${number(Math.round(row.share * 10) / 10)}%`
                : (row.detail ?? t('Not recorded')),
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

  return { frame: { title, description, table }, rows, total, table, fallback };
}

type PlotProps = {
  title: string;
  description: string;
  rows: readonly NestRow[];
  table: NonNullable<ReturnType<typeof useNestData>['table']>;
  children: (active: number) => ReactNode;
};

/** Presentation shell: the plot, one radio per part and the announced reading. */
export default function ChartNest({ title, description, rows, table, children }: PlotProps) {
  const { t } = useI18n();
  const id = useId();
  const [choice, select] = useState(0);
  const active = Math.min(rows.length - 1, Math.max(0, choice));
  const row = table.rows[active]!;

  return (
    <ChartFrame title={title} description={description} table={table}>
      <div className="genux-nest">
        <div className="genux-nest-plot">{children(active)}</div>
        <div
          role="radiogroup"
          aria-label={table.rowHeading}
          className="genux-line-controls genux-nest-controls"
        >
          {rows.map((item, index) => (
            <label key={item.id} data-depth={item.depth}>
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
        <p role="status" aria-live="polite" aria-atomic="true" className="genux-nest-reading">
          {t('{part}: {values}', {
            part: row.label,
            values: table.columns.map((c, i) => `${c.label} ${row.cells[i]}`).join(' · '),
          })}
        </p>
      </div>
    </ChartFrame>
  );
}

export type Box = { x: number; y: number; width: number; height: number };

/**
 * Squarified treemap layout. Amounts become areas inside the given box; the order of the boxes is
 * presentation only, which is why the table publishes the amount and the share of every part.
 */
export function squarify(values: readonly number[], box: Box): Box[] {
  const total = values.reduce((sum, value) => sum + value, 0);
  if (!total) return values.map(() => ({ ...box, width: 0, height: 0 }));
  const result: Box[] = [];
  let rest = { ...box };
  let remaining = total;
  let index = 0;
  while (index < values.length) {
    const horizontal = rest.width >= rest.height;
    const span = horizontal ? rest.height : rest.width;
    // Take as many parts as keep the row's aspect ratio from getting worse.
    let count = 1;
    let best = Infinity;
    let sum = 0;
    for (let take = 1; index + take <= values.length; take += 1) {
      sum += values[index + take - 1]!;
      const thickness = ((horizontal ? rest.width : rest.height) * sum) / remaining;
      const worst = Math.max(
        ...values.slice(index, index + take).map(value => {
          const side = (span * value) / (sum || 1);
          return Math.max(side / (thickness || 1), (thickness || 1) / (side || 1));
        }),
      );
      if (worst <= best) {
        best = worst;
        count = take;
      } else break;
    }
    const row = values.slice(index, index + count);
    const rowSum = row.reduce((a, b) => a + b, 0);
    const thickness = ((horizontal ? rest.width : rest.height) * rowSum) / remaining;
    let offset = horizontal ? rest.y : rest.x;
    for (const value of row) {
      const side = (span * value) / (rowSum || 1);
      result.push(
        horizontal
          ? { x: rest.x, y: offset, width: thickness, height: side }
          : { x: offset, y: rest.y, width: side, height: thickness },
      );
      offset += side;
    }
    if (horizontal) rest = { ...rest, x: rest.x + thickness, width: rest.width - thickness };
    else rest = { ...rest, y: rest.y + thickness, height: rest.height - thickness };
    remaining -= rowSum;
    index += count;
  }
  return result;
}

/** One ring segment as an SVG path, measured from the twelve o'clock position. */
export function ringPath(
  from: number,
  to: number,
  inner: number,
  outer: number,
  centre = 50,
): string {
  const point = (angle: number, radius: number) => {
    const radians = (angle - 90) * (Math.PI / 180);
    return [centre + radius * Math.cos(radians), centre + radius * Math.sin(radians)];
  };
  const large = to - from > 180 ? 1 : 0;
  const [x1, y1] = point(from, outer);
  const [x2, y2] = point(to, outer);
  const [x3, y3] = point(to, inner);
  const [x4, y4] = point(from, inner);
  return [
    `M${x1} ${y1}`,
    `A${outer} ${outer} 0 ${large} 1 ${x2} ${y2}`,
    `L${x3} ${y3}`,
    `A${inner} ${inner} 0 ${large} 0 ${x4} ${y4}`,
    'Z',
  ].join(' ');
}
