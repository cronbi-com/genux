import GenUXGraph from './GenUXGraph';
import { treeModel, type GenUXGraphCommonProps, type GenUXTreeNode } from './GenUXGraphModel';
import { mindMapView } from './GenUXGraphViews';

export type GenUXMindMapProps = GenUXGraphCommonProps & {
  /** The first item with everything below it. */
  data: GenUXTreeNode;
  /** Levels open at the start. Setting it adds a button to every branch. */
  defaultExpandLevel?: number;
};

/** Ideas on both sides of one subject. */
export default function GenUXMindMap({ data, ...rest }: GenUXMindMapProps) {
  return <GenUXGraph {...rest} model={treeModel(data)} view={mindMapView} />;
}
