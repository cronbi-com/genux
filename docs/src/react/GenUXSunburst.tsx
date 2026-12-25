import ChartNest, { nodeTotal, ringPath, useNestData, type GenUXChartNode } from './ChartNest';

export type GenUXSunburstProps = {
  title: string;
  description: string;
  /** A tree of parts; a leaf carries an amount and a branch sums its children. */
  nodes: readonly GenUXChartNode[];
  valueLabel?: string;
  emptyText?: string;
};

type Segment = { id: string; from: number; to: number; depth: number; leaf: boolean };

/** Depth-first segments in the same order the shared table publishes its rows. */
function layout(nodes: readonly GenUXChartNode[], from: number, to: number, depth = 0): Segment[] {
  const total = nodes.reduce((sum, node) => sum + nodeTotal(node), 0);
  let cursor = from;
  return nodes.flatMap(node => {
    const span = total ? ((to - from) * nodeTotal(node)) / total : 0;
    const start = cursor;
    cursor += span;
    return [
      { id: node.id, from: start, to: start + span, depth, leaf: !node.children?.length },
      ...layout(node.children ?? [], start, start + span, depth + 1),
    ];
  });
}

const depthOf = (segments: readonly Segment[]) =>
  segments.reduce((deepest, segment) => Math.max(deepest, segment.depth), 0) + 1;

/**
 * A sunburst drawn from the supplied tree: each ring is one level, and an angle is a share of its
 * parent. Angles are hard to compare by eye, so the published table carries the amount and the
 * share of every part.
 */
export default function GenUXSunburst({
  title,
  description,
  nodes,
  valueLabel,
  emptyText,
}: GenUXSunburstProps) {
  const data = useNestData({ title, description, nodes, valueLabel, emptyText });
  if (data.fallback || !data.table) return data.fallback;
  const segments = layout(nodes, 0, 360);
  const rings = depthOf(segments);
  // The hole keeps the innermost ring readable instead of collapsing into a point.
  const hole = 14;
  const band = (46 - hole) / rings;

  return (
    <ChartNest {...data.frame} rows={data.rows} table={data.table}>
      {active => (
        <svg
          viewBox="0 0 100 100"
          className="genux-sunburst-plot"
          aria-hidden="true"
          focusable="false"
        >
          {segments.map((segment, index) => (
            <path
              key={segment.id}
              d={ringPath(
                segment.from,
                segment.to,
                hole + band * segment.depth,
                hole + band * (segment.depth + 1),
              )}
              className={[
                'genux-sunburst-segment',
                segment.leaf ? 'genux-sunburst-leaf' : 'genux-sunburst-branch',
                active === index ? 'genux-sunburst-active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          ))}
        </svg>
      )}
    </ChartNest>
  );
}
