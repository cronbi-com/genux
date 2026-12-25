import ChartNest, { nodeTotal, useNestData, type GenUXChartNode } from './ChartNest';

export type GenUXCirclePackingProps = {
  title: string;
  description: string;
  /** A tree of parts; a leaf carries an amount and a branch sums its children. */
  nodes: readonly GenUXChartNode[];
  valueLabel?: string;
  emptyText?: string;
};

type Circle = { id: string; cx: number; cy: number; r: number; depth: number; leaf: boolean };

/**
 * Children are placed on one ring inside their parent, largest first. Only the area carries the
 * amount; where a circle sits is presentation, which the documentation states plainly.
 */
function layout(
  nodes: readonly GenUXChartNode[],
  cx: number,
  cy: number,
  radius: number,
  depth = 0,
): Circle[] {
  const sized = nodes
    .map(node => ({ node, value: nodeTotal(node) }))
    .sort((a, b) => b.value - a.value);
  const total = sized.reduce((sum, item) => sum + item.value, 0);
  if (!total) return [];
  // Area is proportional to the amount, so the radius follows its square root.
  const scale = (value: number) => radius * 0.92 * Math.sqrt(value / total);
  const biggest = scale(sized[0]!.value);
  const ring = Math.max(0, radius - biggest) * 0.72;
  return sized.flatMap((item, index) => {
    const own = scale(item.value);
    const angle = (2 * Math.PI * index) / sized.length;
    const x = sized.length === 1 ? cx : cx + ring * Math.cos(angle);
    const y = sized.length === 1 ? cy : cy + ring * Math.sin(angle);
    return [
      {
        id: item.node.id,
        cx: x,
        cy: y,
        r: own,
        depth,
        leaf: !item.node.children?.length,
      },
      ...layout(item.node.children ?? [], x, y, own, depth + 1),
    ];
  });
}

/** Rows arrive depth-first; the drawing is matched to that order by id. */
export default function GenUXCirclePacking({
  title,
  description,
  nodes,
  valueLabel,
  emptyText,
}: GenUXCirclePackingProps) {
  const data = useNestData({ title, description, nodes, valueLabel, emptyText });
  if (data.fallback || !data.table) return data.fallback;
  const circles = layout(nodes, 50, 50, 48);
  const order = new Map(data.rows.map((row, index) => [row.id, index]));

  return (
    <ChartNest {...data.frame} rows={data.rows} table={data.table}>
      {active => (
        <svg
          viewBox="0 0 100 100"
          className="genux-circle-packing-plot"
          aria-hidden="true"
          focusable="false"
        >
          {circles.map(circle => (
            <circle
              key={circle.id}
              cx={circle.cx}
              cy={circle.cy}
              r={Math.max(0, circle.r)}
              className={[
                'genux-circle-packing-node',
                circle.leaf ? 'genux-circle-packing-leaf' : 'genux-circle-packing-branch',
                order.get(circle.id) === active ? 'genux-circle-packing-active' : '',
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
