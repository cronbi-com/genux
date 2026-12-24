import GenUXGraph from './GenUXGraph';
import { treeModel, type GenUXGraphCommonProps, type GenUXTreeNode } from './GenUXGraphModel';
import { indentedView } from './GenUXGraphViews';

export type GenUXIndentedTreeProps = GenUXGraphCommonProps & {
  /** The first item with everything below it. */
  data: GenUXTreeNode;
  /** Levels open at the start; all levels when left out. */
  defaultExpandLevel?: number;
};

/** A hierarchy as indented lines; every branch opens and closes. */
export default function GenUXIndentedTree({
  data,
  defaultExpandLevel = Infinity,
  ...rest
}: GenUXIndentedTreeProps) {
  return (
    <GenUXGraph
      {...rest}
      defaultExpandLevel={defaultExpandLevel}
      model={treeModel(data)}
      view={indentedView}
    />
  );
}
