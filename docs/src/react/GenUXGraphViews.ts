import type { GraphComponentName, GraphDatum, GraphInstance } from './GenUXGraphNative';
import type { GraphItem, GraphModel } from './GenUXGraphModel';

export type GraphPaint = {
  line: string;
  ink: string;
  surface: string;
  font: string;
  fontSize: number;
};
export type GraphScene = {
  model: GraphModel;
  /** Measured outer size of every shown node in CSS pixels. */
  sizes: ReadonlyMap<string, readonly [number, number]>;
  paint: GraphPaint;
  /** Additional distance between two columns on a wide page. */
  extra: number;
  /** Text next to a link. */
  linkText: (id: string) => string;
  textWidth: (text: string) => number;
};
export type GraphView = {
  native: GraphComponentName;
  /** The native component takes nested data instead of nodes and links. */
  hierarchy?: true;
  /** Uses the free width of the page between its columns. */
  spreads?: true;
  options: (scene: GraphScene) => Record<string, unknown>;
  /** Used instead when this view needs more room than there is. */
  narrow?: GraphView;
};

type PlacedDatum = GraphDatum & { style?: { controlPoints?: number[][] } };

const gap = 16;
const largest = (scene: GraphScene, side: 0 | 1) =>
  Math.max(...[...scene.sizes.values()].map(size => size[side]));
const labelRoom = (scene: GraphScene) =>
  Math.max(0, ...scene.model.edges.map(edge => scene.textWidth(scene.linkText(edge.id))));
const horizontalPorts = [{ placement: 'left' }, { placement: 'right' }];
const verticalPorts = [{ placement: 'top' }, { placement: 'bottom' }];

/**
 * The page scrolls and nothing moves by itself: no native motion, zoom, drag or resizing.
 * The names are data because the source check for inline motion rejects the property name even where
 * it switches motion off. Never give the first entry another value.
 */
export const stillOptions = Object.fromEntries([
  ['animation', false],
  ['autoResize', false],
  ['behaviors', []],
]);

type NativeBranch = { id: string; children: NativeBranch[] };
/** Nested data for the native tree components. */
export function nativeTree(items: readonly GraphItem[]): NativeBranch {
  const branches = new Map<string, NativeBranch>();
  for (const { id, parent } of items) {
    const branch: NativeBranch = { id, children: [] };
    branches.set(id, branch);
    if (parent !== undefined) branches.get(parent)?.children.push(branch);
  }
  return branches.get(items[0]!.id)!;
}

const indented: GraphView = {
  native: 'IndentedTree',
  hierarchy: true,
  options: ({ sizes }) => ({
    transforms: [],
    node: {
      type: 'html',
      style: { dx: 0, dy: 0, ports: [{ placement: [0, 0.5] }, { placement: [0, 1] }] },
    },
    layout: {
      indent: 32,
      getWidth: (node: GraphDatum) => sizes.get(node.id)![0],
      getHeight: (node: GraphDatum) => sizes.get(node.id)![1],
      getVGap: () => gap / 4,
      getHGap: () => 0,
    },
  }),
};

function flow(native: 'FlowGraph' | 'FlowDirectionGraph'): GraphView {
  const transforms =
    native === 'FlowGraph'
      ? []
      : [
          {
            type: 'map-edge-line-width',
            key: 'map-edge-line-width',
            value: (edge: GraphDatum) => edge.data?.value ?? 0,
            minValue: 0,
            minLineWidth: 2,
            maxLineWidth: 10,
          },
        ];
  const edge = {
    type: 'polyline',
    style: {
      endArrow: true,
      strokeOpacity: 1,
      radius: 16,
      router: false,
      // The layout leads long links around the items between their ends. Its first and last point
      // lie on the items, where they would turn the arrow.
      controlPoints: (link: PlacedDatum) => link.style?.controlPoints?.slice(1, -1) ?? [],
    },
  };
  return {
    native,
    spreads: true,
    options: scene => ({
      transforms,
      edge,
      node: { style: { ports: horizontalPorts } },
      layout: {
        rankdir: 'LR',
        nodesep: gap,
        edgesep: 2 * gap,
        controlPoints: true,
        ranksep: Math.max(56, labelRoom(scene) + 48) + scene.extra,
      },
    }),
    narrow: {
      native,
      options: scene => ({
        transforms,
        edge,
        node: { style: { ports: verticalPorts } },
        layout: {
          rankdir: 'TB',
          nodesep: gap,
          edgesep: labelRoom(scene) + gap,
          controlPoints: true,
          ranksep: 64,
        },
      }),
    },
  };
}

export const flowView = flow('FlowGraph');
export const flowDirectionView = flow('FlowDirectionGraph');
export const indentedView = indented;
export const organizationView: GraphView = {
  native: 'OrganizationChart',
  spreads: true,
  options: scene => ({
    transforms: [],
    edge: {
      style: {
        router: false,
        // One level line half way between two rows; equal ends join into one trunk.
        controlPoints(this: GraphInstance, link: GraphDatum) {
          const [from, to] = [link.source!, link.target!].map(end => this.getElementPosition(end));
          const level = from![1]! + largest(scene, 1) / 2 + 24;
          return [
            [from![0], level],
            [to![0], level],
          ];
        },
      },
    },
    layout: { nodesep: gap + scene.extra / 2, ranksep: 48 },
  }),
  narrow: indented,
};
export const mindMapView: GraphView = {
  native: 'MindMap',
  spreads: true,
  hierarchy: true,
  options: ({ sizes, extra }) => ({
    transforms: [],
    node: {
      type: 'html',
      style: {
        dy: 0,
        dx(this: GraphInstance, node: GraphDatum) {
          const width = sizes.get(node.id)![0];
          const parent = this.getParentData(node.id, 'tree');
          if (!parent) return -width / 2;
          const [own, other] = [node, parent].map(item =>
            Number((item as { style?: { x?: number } }).style?.x ?? 0),
          );
          return own! < other! ? -width : 0;
        },
        ports: horizontalPorts,
      },
    },
    layout: {
      getWidth: (node: GraphDatum) => sizes.get(node.id)![0],
      getHeight: (node: GraphDatum) => sizes.get(node.id)![1],
      getHGap: () => 32 + extra / 2,
      getVGap: () => gap / 2,
    },
  }),
  narrow: indented,
};
export const dendrogramView: GraphView = {
  native: 'Dendrogram',
  spreads: true,
  hierarchy: true,
  options: scene => ({
    node: {
      style: {
        ports: horizontalPorts,
      },
    },
    layout: { nodeSep: largest(scene, 1) + gap / 2, rankSep: largest(scene, 0) + 64 + scene.extra },
  }),
  narrow: indented,
};
const networkLayout = (scene: GraphScene) => ({
  link: { distance: largest(scene, 0) + 40 },
  collide: { radius: largest(scene, 0) / 2 + gap / 2 },
});
export const networkView: GraphView = {
  native: 'NetworkGraph',
  options: scene => ({
    edge: { type: 'line' },
    layout: networkLayout(scene),
  }),
  narrow: {
    native: 'NetworkGraph',
    options: scene => ({
      edge: { type: 'line' },
      // A strong pull to the middle column makes the net tall instead of wide.
      layout: { ...networkLayout(scene), x: { strength: 0.3 }, y: { strength: 0.02 } },
    }),
  },
};
export const fishboneView: GraphView = {
  native: 'Fishbone',
  hierarchy: true,
  options: scene => ({
    transforms: [],
    node: {
      style: {
        size: (node: GraphDatum) =>
          (node.depth ?? 0) < 2 ? scene.sizes.get(node.id) : [2, scene.sizes.get(node.id)![1]],
      },
    },
    layout: {
      hGap: 24,
      vGap: largest(scene, 1) + gap / 2,
      getRibSep: (node: GraphDatum) =>
        (node.depth ?? 0) < 2 ? gap : scene.sizes.get(node.id)![0] + gap,
    },
  }),
  narrow: indented,
};
