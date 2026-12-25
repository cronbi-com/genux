import GenUXGraph from './GenUXGraph';
import {
  graphModel,
  type GenUXGraphCommonProps,
  type GenUXGraphLink,
  type GenUXGraphNode,
} from './GenUXGraphModel';
import { networkView } from './GenUXGraphViews';

export type GenUXNetworkGraphProps = GenUXGraphCommonProps & {
  nodes: readonly GenUXGraphNode[];
  links: readonly GenUXGraphLink[];
};

/** Items that are linked in any direction, without a first or a last one. */
export default function GenUXNetworkGraph({ nodes, links, ...rest }: GenUXNetworkGraphProps) {
  return <GenUXGraph {...rest} model={graphModel(nodes, links)} view={networkView} />;
}
