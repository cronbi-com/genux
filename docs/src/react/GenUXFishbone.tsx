import GenUXGraph from './GenUXGraph';
import { treeModel, type GenUXGraphCommonProps, type GenUXTreeNode } from './GenUXGraphModel';
import { fishboneView } from './GenUXGraphViews';

export type GenUXFishboneProps = GenUXGraphCommonProps & {
  /** The first item with everything below it. */
  data: GenUXTreeNode;
};

/** One effect and its causes, grouped along a spine. */
export default function GenUXFishbone({ data, ...rest }: GenUXFishboneProps) {
  return <GenUXGraph {...rest} model={treeModel(data)} view={fishboneView} />;
}
