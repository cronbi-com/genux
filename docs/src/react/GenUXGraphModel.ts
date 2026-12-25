/** One place in a diagram. */
export type GenUXGraphNode = Readonly<{
  id: string;
  label: string;
  /** One short line under the label. */
  detail?: string;
  /** The id of an entry in `kinds`. */
  kind?: string;
}>;
export type GenUXGraphLink = Readonly<{
  source: string;
  target: string;
  label?: string;
  /** An amount of zero or more. */
  value?: number;
}>;
/** One place in a hierarchy, with the places below it. */
export type GenUXTreeNode = GenUXGraphNode & Readonly<{ children?: readonly GenUXTreeNode[] }>;
export type GenUXGraphKind = Readonly<{ id: string; label: string }>;

/** The settings every diagram shares. */
export type GenUXGraphCommonProps = {
  /** Visible name of the diagram. */
  title: string;
  description?: string;
  /** Named groups; each one gets its own mark and a place in the legend. At most four. */
  kinds?: readonly GenUXGraphKind[];
  selectedId?: string;
  defaultSelectedId?: string;
  /** Runs once for each press; undefined when the selection is cleared. */
  onSelect?: (id: string | undefined) => void;
};

export type GraphItem = GenUXGraphNode & { depth: number; parent?: string; children: string[] };
export type GraphEdge = GenUXGraphLink & { id: string };
export type GraphModel = { tree: boolean; items: GraphItem[]; edges: GraphEdge[] };

/**
 * Nodes and links share one set of names in the drawing library, and it names a tree link after both
 * of its ends with a dash between them. Item ids get a prefix and hide their own dashes, so an item
 * such as `sales-team` never has the name of the link of `sales` and `team`.
 */
export const itemId = (id: string) => `n:${id.replaceAll('%', '%25').replaceAll('-', '%2D')}`;
export const publicId = (id: string) => id.slice(2).replaceAll('%2D', '-').replaceAll('%25', '%');

export const graphKindLimit = 4;

export function graphModel(
  nodes: readonly GenUXGraphNode[],
  links: readonly GenUXGraphLink[],
): GraphModel {
  return {
    tree: false,
    items: nodes.map(node => ({ ...node, id: itemId(node.id), depth: 0, children: [] })),
    edges: links.map((link, index) => ({
      ...link,
      id: `link-${index}`,
      source: itemId(link.source),
      target: itemId(link.target),
    })),
  };
}

export function treeModel(root: GenUXTreeNode): GraphModel {
  const items: GraphItem[] = [];
  const edges: GraphEdge[] = [];
  const seen = new Set<string>();
  const visit = (node: GenUXTreeNode, depth: number, parent?: string) => {
    const { children = [], ...rest } = node;
    const id = itemId(node.id);
    items.push({ ...rest, id, depth, parent, children: children.map(child => itemId(child.id)) });
    // The native tree data uses the same edge id.
    if (parent !== undefined) edges.push({ id: `${parent}-${id}`, source: parent, target: id });
    // A repeated id is reported as a problem; following it could never end.
    if (seen.has(id)) return;
    seen.add(id);
    children.forEach(child => visit(child, depth + 1, id));
  };
  visit(root, 0);
  return { tree: true, items, edges };
}

/** English reason the diagram cannot be drawn, or undefined when every part is usable. */
export function graphDataProblem(
  { items, edges }: GraphModel,
  kinds: readonly GenUXGraphKind[] = [],
): string | undefined {
  if (items.length === 0) return 'Add at least one item.';
  const ids = new Set(items.map(item => item.id));
  if (ids.size !== items.length || ids.has(itemId(''))) return 'Every item needs a unique id.';
  if (items.some(item => item.label.trim() === '')) return 'Every item needs a name.';
  if (edges.some(edge => !ids.has(edge.source) || !ids.has(edge.target)))
    return 'Every link needs two existing items.';
  if (edges.some(({ value }) => value !== undefined && !(Number.isFinite(value) && value >= 0)))
    return 'Values must be finite numbers of zero or more.';
  if (kinds.length > graphKindLimit) return 'Use at most four kinds.';
  const kindIds = new Set(kinds.map(kind => kind.id));
  if (items.some(item => item.kind !== undefined && !kindIds.has(item.kind)))
    return 'Every kind needs an entry in the legend.';
  return undefined;
}

/** Items that stay in the drawing while the given branches are closed. */
export function openItems(items: readonly GraphItem[], closed: ReadonlySet<string>) {
  const shown = new Set<string>();
  // Parents always come before their children.
  return items.filter(item => {
    const visible =
      item.parent === undefined || (shown.has(item.parent) && !closed.has(item.parent));
    if (visible) shown.add(item.id);
    return visible;
  });
}
