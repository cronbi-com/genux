import GenUXGraph from './GenUXGraph';
import {
  graphModel,
  type GenUXGraphCommonProps,
  type GenUXGraphLink,
  type GenUXGraphNode,
} from './GenUXGraphModel';
import { flowDirectionView } from './GenUXGraphViews';

export type GenUXFlowDirectionGraphProps = GenUXGraphCommonProps & {
  nodes: readonly GenUXGraphNode[];
  links: readonly GenUXGraphLink[];
};

/** Amounts that move from one place to the next; a wider link carries more. */
export default function GenUXFlowDirectionGraph({
  nodes,
  links,
  ...rest
}: GenUXFlowDirectionGraphProps) {
  return <GenUXGraph {...rest} model={graphModel(nodes, links)} view={flowDirectionView} />;
}
