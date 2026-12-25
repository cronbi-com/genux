import { useId, useState } from 'react';
import ChartFrame from './ChartFrame';
import { useStatFormat } from './StatPlot';
import { useI18n } from './useI18n';

export type GenUXSankeyNode = {
  /** Stable id, unique across the diagram. */
  id: string;
  label: string;
};

export type GenUXSankeyLink = {
  /** Id of the node the amount leaves. */
  from: string;
  /** Id of the node the amount reaches. */
  to: string;
  value: number;
};

export type GenUXSankeyProps = {
  title: string;
  description: string;
  nodes: readonly GenUXSankeyNode[];
  links: readonly GenUXSankeyLink[];
  valueLabel?: string;
  emptyText?: string;
};

type Placed = {
  id: string;
  label: string;
  column: number;
  top: number;
  height: number;
  total: number;
};

function invalid(nodes: readonly GenUXSankeyNode[], links: readonly GenUXSankeyLink[]) {
  const ids = new Set<string>();
  for (const node of nodes) {
    if (typeof node.id !== 'string' || !node.id.trim() || ids.has(node.id))
      return 'Every node needs a unique id.';
    ids.add(node.id);
    if (typeof node.label !== 'string' || !node.label.trim()) return 'Every node needs a name.';
  }
  for (const link of links) {
    if (!ids.has(link.from) || !ids.has(link.to))
      return 'Every flow needs a known source and target.';
    if (link.from === link.to) return 'A flow cannot start and end at the same node.';
    if (!Number.isFinite(link.value) || link.value < 0)
      return 'A flow cannot show a negative amount.';
  }
  // A cycle would never settle into columns, so it is refused rather than drawn half way.
  const depth = new Map<string, number>();
  const visit = (id: string, trail: Set<string>): number | undefined => {
    if (trail.has(id)) return undefined;
    const cached = depth.get(id);
    if (cached !== undefined) return cached;
    const inbound = links.filter(link => link.to === id);
    let level = 0;
    for (const link of inbound) {
      const from = visit(link.from, new Set([...trail, id]));
      if (from === undefined) return undefined;
      level = Math.max(level, from + 1);
    }
    depth.set(id, level);
    return level;
  };
  for (const node of nodes)
    if (visit(node.id, new Set()) === undefined) return 'A flow cannot loop back on itself.';
  return undefined;
}

/** Column of each node: one step further than the furthest node flowing into it. */
function columns(nodes: readonly GenUXSankeyNode[], links: readonly GenUXSankeyLink[]) {
  const depth = new Map<string, number>(nodes.map(node => [node.id, 0]));
  for (let pass = 0; pass < nodes.length; pass += 1)
    for (const link of links)
      depth.set(link.to, Math.max(depth.get(link.to) ?? 0, (depth.get(link.from) ?? 0) + 1));
  return depth;
}

/**
 * A Sankey diagram drawn from the supplied nodes and flows. Every flow is published as a table row
 * with its source, its target and its amount, so no reading depends on following a ribbon by eye.
 */
export default function GenUXSankey({
  title,
  description,
  nodes,
  links,
  valueLabel,
  emptyText,
}: GenUXSankeyProps) {
  const { t } = useI18n();
  const { number } = useStatFormat();
  const id = useId();
  const [choice, select] = useState(0);
  const issue = invalid(nodes, links);
  const total = links.reduce((sum, link) => sum + link.value, 0);
  const measured = !issue && nodes.length > 0 && links.length > 0 && total > 0;

  const table = measured
    ? {
        rowHeading: t('Flow'),
        columns: [
          { id: 'value', label: valueLabel ?? t('Amount') },
          { id: 'share', label: t('Share') },
        ],
        rows: links.map(link => ({
          label: t('{from} to {to}', {
            from: nodes.find(node => node.id === link.from)?.label ?? link.from,
            to: nodes.find(node => node.id === link.to)?.label ?? link.to,
          }),
          cells: [
            number(link.value),
            `${number(Math.round(((100 * link.value) / total) * 10) / 10)}%`,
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
            (emptyText ?? t('No observations yet'))
          )}
        </div>
      </ChartFrame>
    );

  const depth = columns(nodes, links);
  const widest = Math.max(...nodes.map(node => depth.get(node.id) ?? 0));
  const throughput = (node: GenUXSankeyNode) =>
    Math.max(
      links.filter(link => link.from === node.id).reduce((sum, link) => sum + link.value, 0),
      links.filter(link => link.to === node.id).reduce((sum, link) => sum + link.value, 0),
    );
  const placed: Placed[] = [];
  for (let column = 0; column <= widest; column += 1) {
    const inColumn = nodes.filter(node => depth.get(node.id) === column);
    const sum = inColumn.reduce((amount, node) => amount + throughput(node), 0) || 1;
    const gap = inColumn.length > 1 ? 4 : 0;
    let cursor = 0;
    for (const node of inColumn) {
      const height = ((100 - gap * (inColumn.length - 1)) * throughput(node)) / sum;
      placed.push({
        id: node.id,
        label: node.label,
        column,
        top: cursor,
        height,
        total: throughput(node),
      });
      cursor += height + gap;
    }
  }
  const at = (nodeId: string) => placed.find(item => item.id === nodeId);
  const columnX = (column: number) => (widest ? (96 * column) / widest : 0);

  // Flows leave and arrive stacked in the order they are supplied, so a ribbon never overlaps itself.
  const outbound = new Map<string, number>();
  const inbound = new Map<string, number>();
  const ribbons = links.map(link => {
    const from = at(link.from)!;
    const to = at(link.to)!;
    const fromSum = links
      .filter(item => item.from === link.from)
      .reduce((sum, item) => sum + item.value, 0);
    const toSum = links
      .filter(item => item.to === link.to)
      .reduce((sum, item) => sum + item.value, 0);
    const fromHeight = (from.height * link.value) / (fromSum || 1);
    const toHeight = (to.height * link.value) / (toSum || 1);
    const fromTop = from.top + (outbound.get(link.from) ?? 0);
    const toTop = to.top + (inbound.get(link.to) ?? 0);
    outbound.set(link.from, (outbound.get(link.from) ?? 0) + fromHeight);
    inbound.set(link.to, (inbound.get(link.to) ?? 0) + toHeight);
    const x1 = columnX(from.column) + 3;
    const x2 = columnX(to.column);
    const mid = (x1 + x2) / 2;
    return {
      key: `${link.from}-${link.to}`,
      d: [
        `M${x1} ${fromTop}`,
        `C${mid} ${fromTop} ${mid} ${toTop} ${x2} ${toTop}`,
        `L${x2} ${toTop + toHeight}`,
        `C${mid} ${toTop + toHeight} ${mid} ${fromTop + fromHeight} ${x1} ${fromTop + fromHeight}`,
        'Z',
      ].join(' '),
    };
  });

  const active = Math.min(links.length - 1, Math.max(0, choice));
  const row = table!.rows[active]!;

  return (
    <ChartFrame title={title} description={description} table={table}>
      <div className="genux-relation">
        <div className="genux-relation-plot">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="genux-sankey-plot"
            aria-hidden="true"
            focusable="false"
          >
            {ribbons.map((ribbon, index) => (
              <path
                key={ribbon.key}
                d={ribbon.d}
                className={
                  active === index ? 'genux-sankey-flow genux-sankey-active' : 'genux-sankey-flow'
                }
              />
            ))}
            {placed.map(node => (
              <rect
                key={node.id}
                className="genux-sankey-node"
                x={columnX(node.column)}
                width="3"
                y={node.top}
                height={Math.max(0.6, node.height)}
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
