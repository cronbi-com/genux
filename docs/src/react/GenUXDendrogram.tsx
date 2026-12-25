import GenUXGraph from './GenUXGraph';
import { treeModel, type GenUXGraphCommonProps, type GenUXTreeNode } from './GenUXGraphModel';
import { dendrogramView } from './GenUXGraphViews';

export type GenUXDendrogramProps = GenUXGraphCommonProps & {
  /** The first item with everything below it. */
  data: GenUXTreeNode;
};

/** Groups that split step by step, with every last item on one line. */
export default function GenUXDendrogram({ data, ...rest }: GenUXDendrogramProps) {
  return <GenUXGraph {...rest} model={treeModel(data)} view={dendrogramView} />;
}
