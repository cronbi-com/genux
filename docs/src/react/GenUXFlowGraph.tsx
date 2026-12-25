import GenUXGraph from './GenUXGraph';
import {
  graphModel,
  type GenUXGraphCommonProps,
  type GenUXGraphLink,
  type GenUXGraphNode,
} from './GenUXGraphModel';
import { flowView } from './GenUXGraphViews';

export type GenUXFlowGraphProps = GenUXGraphCommonProps & {
  nodes: readonly GenUXGraphNode[];
  links: readonly GenUXGraphLink[];
};

/** Steps and decisions in the order in which they happen. */
export default function GenUXFlowGraph({ nodes, links, ...rest }: GenUXFlowGraphProps) {
  return <GenUXGraph {...rest} model={graphModel(nodes, links)} view={flowView} />;
}
