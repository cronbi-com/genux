// Framework-free tree model shared by GenUXTree and GenUXTreeSelect. Pure data: no React, DOM or
// native import, so a host can reorder or search a tree before any renderer mounts.

export type GenUXTreeNode = {
  /** Stable key, unique across the whole tree. */
  key: string;
  /** Readable node name. */
  label: string;
  /** Optional second line; never the only carrier of meaning. */
  detail?: string;
  /** An unavailable node is never selected, checked or moved. */
  disabled?: boolean;
  children?: readonly GenUXTreeNode[];
};

/** Every key of one branch, the node itself first. */
export function treeKeys(nodes: readonly GenUXTreeNode[]): string[] {
  return nodes.flatMap(node => [node.key, ...treeKeys(node.children ?? [])]);
}

/** Keys of every node that has children, so a host can expand whole branches. */
export function branchKeys(nodes: readonly GenUXTreeNode[]): string[] {
  return nodes.flatMap(node =>
    node.children?.length ? [node.key, ...branchKeys(node.children)] : [],
  );
}

/** The first node carrying this key, searched depth first. */
export function findNode(nodes: readonly GenUXTreeNode[], key: string): GenUXTreeNode | undefined {
  for (const node of nodes) {
    if (node.key === key) return node;
    const found = findNode(node.children ?? [], key);
    if (found) return found;
  }
  return undefined;
}

/** Labels from the root to this key, so a selection stays recognizable out of context. */
export function nodePath(nodes: readonly GenUXTreeNode[], key: string): string[] {
  for (const node of nodes) {
    if (node.key === key) return [node.label];
    const inside = nodePath(node.children ?? [], key);
    if (inside.length) return [node.label, ...inside];
  }
  return [];
}

/** Duplicate keys break selection and expansion; the renderer refuses such data. */
export function duplicateKey(nodes: readonly GenUXTreeNode[]): string | undefined {
  const seen = new Set<string>();
  for (const key of treeKeys(nodes)) {
    if (seen.has(key)) return key;
    seen.add(key);
  }
  return undefined;
}

const without = (nodes: readonly GenUXTreeNode[], key: string): GenUXTreeNode[] =>
  nodes
    .filter(node => node.key !== key)
    .map(node => (node.children ? { ...node, children: without(node.children, key) } : node));

type Placement = 'before' | 'after' | 'inside';

function place(
  nodes: readonly GenUXTreeNode[],
  target: string,
  moved: GenUXTreeNode,
  placement: Placement,
): GenUXTreeNode[] {
  const result: GenUXTreeNode[] = [];
  for (const node of nodes) {
    if (node.key === target) {
      if (placement === 'before') result.push(moved, node);
      else if (placement === 'after') result.push(node, moved);
      else result.push({ ...node, children: [moved, ...(node.children ?? [])] });
      continue;
    }
    result.push(
      node.children ? { ...node, children: place(node.children, target, moved, placement) } : node,
    );
  }
  return result;
}

/**
 * Move one node next to or inside another and return a new tree. A node is never moved into its
 * own branch, onto itself or next to an unavailable neighbour; such a move returns the same tree
 * so a refused drag cannot silently lose data.
 */
export function moveNode(
  nodes: readonly GenUXTreeNode[],
  dragKey: string,
  dropKey: string,
  placement: Placement,
): readonly GenUXTreeNode[] {
  if (dragKey === dropKey) return nodes;
  const moved = findNode(nodes, dragKey);
  const target = findNode(nodes, dropKey);
  if (!moved || !target || moved.disabled || target.disabled) return nodes;
  // Dropping a branch inside itself would detach every descendant.
  if (treeKeys([moved]).includes(dropKey)) return nodes;
  return place(without(nodes, dragKey), dropKey, moved, placement);
}
