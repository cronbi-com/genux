import ChartNest, {
  nodeTotal,
  squarify,
  useNestData,
  type Box,
  type GenUXChartNode,
} from './ChartNest';

export type GenUXTreemapProps = {
  title: string;
  description: string;
  /** A tree of parts; a leaf carries an amount and a branch sums its children. */
  nodes: readonly GenUXChartNode[];
  valueLabel?: string;
  emptyText?: string;
};

type Cell = { id: string; box: Box; depth: number; leaf: boolean };

/** Depth-first boxes in the same order the shared table publishes its rows. */
function layout(nodes: readonly GenUXChartNode[], box: Box, depth = 0): Cell[] {
  const boxes = squarify(
    nodes.map(node => nodeTotal(node)),
    box,
  );
  return nodes.flatMap((node, index) => {
    const own = boxes[index]!;
    const inset = Math.min(1.2, own.width / 8, own.height / 8);
    const cell: Cell = { id: node.id, box: own, depth, leaf: !node.children?.length };
    return [
      cell,
      ...layout(
        node.children ?? [],
        {
          x: own.x + inset,
          y: own.y + inset,
          width: Math.max(0, own.width - inset * 2),
          height: Math.max(0, own.height - inset * 2),
        },
        depth + 1,
      ),
    ];
  });
}

/**
 * A treemap drawn from the supplied tree: an amount becomes an area, never a length. Where two
 * areas look alike, the published table carries the amount and the share of every part, so no
 * reading depends on comparing rectangles by eye.
 */
export default function GenUXTreemap({
  title,
  description,
  nodes,
  valueLabel,
  emptyText,
}: GenUXTreemapProps) {
  const data = useNestData({ title, description, nodes, valueLabel, emptyText });
  if (data.fallback || !data.table) return data.fallback;
  const cells = layout(nodes, { x: 0, y: 0, width: 100, height: 100 });

  return (
    <ChartNest {...data.frame} rows={data.rows} table={data.table}>
      {active => (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="genux-treemap-plot"
          aria-hidden="true"
          focusable="false"
        >
          {cells.map((cell, index) => (
            <rect
              key={cell.id}
              x={cell.box.x}
              y={cell.box.y}
              width={Math.max(0, cell.box.width)}
              height={Math.max(0, cell.box.height)}
              className={[
                'genux-treemap-cell',
                cell.leaf ? 'genux-treemap-leaf' : 'genux-treemap-branch',
                active === index ? 'genux-treemap-active' : '',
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
