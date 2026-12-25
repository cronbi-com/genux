// The names of @ant-design/graphs 2.1.1 that GenUXGraph uses.
import type { ComponentType } from 'react';
export interface GraphDatum {
  id: string;
  depth?: number;
  source?: string;
  target?: string;
  data?: Record<string, unknown>;
}
export interface GraphInstance {
  readonly destroyed: boolean;
  setSize(width: number, height: number): void;
  translateBy(offset: [number, number], animation?: false): Promise<void>;
  getViewportByCanvas(point: number[]): number[];
  getElementPosition(id: string): number[];
  getElementRenderStyle(id: string): Record<string, unknown>;
  getElementRenderBounds(id: string): { min: ArrayLike<number>; max: ArrayLike<number> };
  getParentData(id: string, hierarchy: 'tree'): GraphDatum | undefined;
  setElementState(state: Record<string, string[]>, animation?: false): Promise<void>;
}
export type GraphOptions = Record<string, unknown> & {
  onReady?: (graph: GraphInstance) => void;
};
export type GraphComponentName =
  | 'Dendrogram'
  | 'Fishbone'
  | 'FlowDirectionGraph'
  | 'FlowGraph'
  | 'IndentedTree'
  | 'MindMap'
  | 'NetworkGraph'
  | 'OrganizationChart';
export type GraphLibrary = Readonly<Record<GraphComponentName, ComponentType<GraphOptions>>>;
